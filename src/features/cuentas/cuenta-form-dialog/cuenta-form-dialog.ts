import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormField, form, required, validateStandardSchema, type LogicFn } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatError, MatFormField, MatHint, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { QueryClient } from '@tanstack/angular-query';
import { z } from 'zod';
import { injectCreateCuenta, injectUpdateCuenta } from '../../../api/generated/endpoints/cuentas/cuentas';
import type { EntitySet } from '../../../api/generated/entities';
import type { Cuenta } from '../../../api/generated/model/cuenta';
import { CuentaRolesItem } from '../../../api/generated/model/cuentaRolesItem';
import { Notificaciones } from '../../../core/notificaciones/notificaciones';
import { ApiErrorAlert } from '../../../shared/ui/api-error-alert/api-error-alert';
import { VerPassword } from '../../../shared/forms/ver-password/ver-password';
import { displayEntity } from '../../../entities/registry';
import { ErroresAlEnviar, mensajeError, provideErroresAlEnviar } from '../../../shared/forms/errores-al-enviar';
import { POLITICA_PASSWORD } from '../../auth/politica-password';
import { EntitySelect, type EntityRef } from '../../entities/entity-select/entity-select';
import { injectEntity } from '../../entities/data/entity-queries';
import { refrescarCuentas } from '../refrescar-cuentas';

const ROLES = Object.values(CuentaRolesItem);

const cuentaSchema = z.object({
  usuario: z.string().trim(),
  // Opcional: vacio o un email valido.
  email: z
    .string()
    .trim()
    .refine((v) => v === '' || z.email().safeParse(v).success, 'Ingresá un email válido.'),
  password: z.string(),
  confirmacion: z.string(),
  rol: z.enum(ROLES as [CuentaRolesItem, ...CuentaRolesItem[]]),
  bloqueada: z.boolean(),
  // Persona vinculada: un Usuario existente (selector) o uno nuevo que la API crea en el mismo paso.
  modoPersona: z.enum(['existente', 'nueva']),
  nombre: z.string().trim(),
  apellido: z.string().trim(),
  numeroDocumento: z.string().trim(),
});
type CuentaForm = z.infer<typeof cuentaSchema>;

/**
 * Reglas que dependen del modo: en el alta, usuario y contraseña; con rol Usuario y persona nueva, sus datos.
 * Se validan sobre los valores ya recortados: un texto con solo espacios cuenta como vacio. Las reglas `required` del
 * formulario repiten los obligatorios porque marcan el asterisco, pero no recortan.
 */
const cuentaSchemaPara = (esAlta: boolean) =>
  cuentaSchema.superRefine((v, ctx) => {
    if (v.rol === CuentaRolesItem.Usuario && v.modoPersona === 'nueva') {
      if (!v.nombre) ctx.addIssue({ code: 'custom', path: ['nombre'], message: 'Ingresá el nombre.' });
      if (!v.apellido) ctx.addIssue({ code: 'custom', path: ['apellido'], message: 'Ingresá el apellido.' });
      if (!v.numeroDocumento)
        ctx.addIssue({ code: 'custom', path: ['numeroDocumento'], message: 'Ingresá el documento.' });
    }
    if (!esAlta) return;
    if (!v.usuario) ctx.addIssue({ code: 'custom', path: ['usuario'], message: 'Ingresá el usuario.' });
    if (!v.password) ctx.addIssue({ code: 'custom', path: ['password'], message: 'Ingresá la contraseña.' });
    if (v.password !== v.confirmacion)
      ctx.addIssue({ code: 'custom', path: ['confirmacion'], message: 'Las contraseñas no coinciden.' });
  });

/** Alta (sin `cuenta`) o edición de una cuenta. La persona vinculada es un Usuario del dominio. */
@Component({
  selector: 'app-cuenta-form-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideErroresAlEnviar()],
  imports: [
    FormField,
    MatButton,
    MatButtonToggle,
    MatButtonToggleGroup,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    MatError,
    MatFormField,
    MatHint,
    MatInput,
    MatLabel,
    MatOption,
    MatProgressSpinner,
    MatSelect,
    MatSlideToggle,
    MatSuffix,
    ApiErrorAlert,
    EntitySelect,
    VerPassword,
  ],
  templateUrl: './cuenta-form-dialog.html',
  styleUrl: './cuenta-form-dialog.css',
})
export class CuentaFormDialog {
  protected readonly ref = inject(MatDialogRef);
  private readonly queryClient = inject(QueryClient);
  private readonly notificaciones = inject(Notificaciones);
  private readonly errores = inject(ErroresAlEnviar);
  protected readonly cuenta = inject<{ cuenta?: Cuenta }>(MAT_DIALOG_DATA).cuenta;
  private readonly esAlta = !this.cuenta;

  protected readonly ROLES = ROLES;
  protected readonly POLITICA_PASSWORD = POLITICA_PASSWORD;
  protected readonly mensajeError = mensajeError;

  private readonly schema = cuentaSchemaPara(this.esAlta);
  protected readonly modelo = signal<CuentaForm>({
    usuario: this.cuenta?.usuario ?? '',
    email: this.cuenta?.email ?? '',
    password: '',
    confirmacion: '',
    rol: (this.cuenta?.roles[0] as CuentaRolesItem | undefined) ?? CuentaRolesItem.Usuario,
    bloqueada: this.cuenta?.bloqueada ?? false,
    modoPersona: 'existente',
    nombre: '',
    apellido: '',
    numeroDocumento: '',
  });
  protected readonly formulario = form(this.modelo, (p) => {
    validateStandardSchema(p, this.schema);
    // Obligatorios: marcan el asterisco; los mensajes son los mismos del schema.
    required(p.rol);
    if (this.esAlta) {
      required(p.usuario, { message: 'Ingresá el usuario.' });
      required(p.password, { message: 'Ingresá la contraseña.' });
      // Con las dos vacias el unico error es el de la contraseña (como en el schema).
      required(p.confirmacion, {
        message: 'Las contraseñas no coinciden.',
        when: ({ valueOf }) => valueOf(p.password) !== '',
      });
    }
    const personaNueva: LogicFn<string, boolean> = ({ valueOf }) =>
      valueOf(p.rol) === CuentaRolesItem.Usuario && valueOf(p.modoPersona) === 'nueva';
    required(p.nombre, { message: 'Ingresá el nombre.', when: personaNueva });
    required(p.apellido, { message: 'Ingresá el apellido.', when: personaNueva });
    required(p.numeroDocumento, { message: 'Ingresá el documento.', when: personaNueva });
  });

  // Persona vinculada: se muestra con su nombre en cuanto se carga.
  private readonly vinculado = injectEntity(
    (): EntitySet => 'Usuarios',
    () => this.cuenta?.usuarioId ?? undefined,
  );
  private readonly persona = signal<EntityRef | null | undefined>(undefined);
  protected readonly personaActual = computed<EntityRef | null>(() => {
    const persona = this.persona();
    if (persona !== undefined) return persona;
    const usuarioId = this.cuenta?.usuarioId;
    if (usuarioId == null) return null;
    const data = this.vinculado.data();
    return { set: 'Usuarios', key: usuarioId, label: data ? displayEntity(data, 'Usuario') : `Usuario #${usuarioId}` };
  });

  private readonly crear = injectCreateCuenta();
  private readonly modificar = injectUpdateCuenta();
  protected readonly pendiente = computed(() => (this.esAlta ? this.crear.isPending() : this.modificar.isPending()));
  protected readonly error = computed(() => (this.esAlta ? this.crear.error() : this.modificar.error()));

  protected readonly requierePersona = computed(() => this.modelo().rol === CuentaRolesItem.Usuario);
  protected readonly faltaPersona = signal(false);

  protected setModoPersona(modo: 'existente' | 'nueva'): void {
    this.formulario.modoPersona().value.set(modo);
    this.faltaPersona.set(false);
  }

  protected setPersona(valor: EntityRef | null): void {
    this.persona.set(valor);
    this.faltaPersona.set(false);
  }

  protected enviar(evento: Event): void {
    evento.preventDefault();
    this.errores.enviado.set(true);
    // Una cuenta de rol Usuario tiene que quedar vinculada a una persona (la API tambien lo exige). Se marca junto con
    // los demas errores, aunque haya otros campos invalidos.
    const requierePersona = this.requierePersona();
    const nueva = requierePersona && this.modelo().modoPersona === 'nueva';
    const personaActual = this.personaActual();
    this.faltaPersona.set(requierePersona && !nueva && !personaActual);
    if (this.formulario().invalid() || this.faltaPersona()) return;
    const v = this.schema.parse(this.modelo());
    const usuarioId = !nueva && personaActual ? Number(personaActual.key) : null;
    const nuevoUsuario = nueva
      ? { nombre: v.nombre, apellido: v.apellido, numeroDocumento: v.numeroDocumento }
      : undefined;
    const email = v.email || null;
    const alTerminar = {
      onSuccess: async () => {
        await refrescarCuentas(this.queryClient);
        this.notificaciones.show({ color: 'green', message: this.esAlta ? 'Cuenta creada.' : 'Cuenta actualizada.' });
        this.ref.close();
      },
    };
    if (!this.cuenta)
      this.crear.mutate(
        { data: { usuario: v.usuario, email, password: v.password, rol: v.rol, usuarioId, nuevoUsuario } },
        alTerminar,
      );
    else
      this.modificar.mutate(
        { id: this.cuenta.id, data: { email, rol: v.rol, bloqueada: v.bloqueada, usuarioId, nuevoUsuario } },
        alTerminar,
      );
  }
}
