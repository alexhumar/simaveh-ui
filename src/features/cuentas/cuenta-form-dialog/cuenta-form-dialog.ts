import { ChangeDetectionStrategy, Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { FormField, FormRoot, form, required, validateStandardSchema, type LogicFn } from '@angular/forms/signals';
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
import { Notificaciones } from '../../../core/notificaciones';
import { ApiErrorAlert } from '../../../shared/ui/api-error-alert/api-error-alert';
import { VerPassword } from '../../../shared/forms/ver-password/ver-password';
import { displayEntity } from '../../../entities/registry';
import { mensajeError } from '../../../shared/forms/mensaje-error';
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
  persona: z.custom<EntityRef | null>(),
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
  imports: [
    FormField,
    FormRoot,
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
  protected readonly cuenta = inject<{ cuenta?: Cuenta }>(MAT_DIALOG_DATA).cuenta;
  private readonly esAlta = !this.cuenta;
  private readonly usuarioId = this.cuenta?.usuarioId;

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
    persona:
      this.usuarioId != null ? { set: 'Usuarios', key: this.usuarioId, label: `Usuario #${this.usuarioId}` } : null,
    nombre: '',
    apellido: '',
    numeroDocumento: '',
  });
  protected readonly formulario = form(
    this.modelo,
    (p) => {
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
      // Una cuenta de rol Usuario tiene que quedar vinculada a una persona (la API tambien lo exige).
      const persona =
        (modo: CuentaForm['modoPersona']): LogicFn<unknown, boolean> =>
        ({ valueOf }) =>
          valueOf(p.rol) === CuentaRolesItem.Usuario && valueOf(p.modoPersona) === modo;
      required(p.persona, {
        message: 'Una cuenta con rol Usuario tiene que estar vinculada a una persona.',
        when: persona('existente'),
      });
      required(p.nombre, { message: 'Ingresá el nombre.', when: persona('nueva') });
      required(p.apellido, { message: 'Ingresá el apellido.', when: persona('nueva') });
      required(p.numeroDocumento, { message: 'Ingresá el documento.', when: persona('nueva') });
    },
    { submission: { action: async () => this.guardar() } },
  );

  private readonly vinculado = injectEntity(
    (): EntitySet => 'Usuarios',
    () => this.usuarioId ?? undefined,
  );

  private readonly crear = injectCreateCuenta();
  private readonly modificar = injectUpdateCuenta();
  protected readonly pendiente = computed(() => (this.esAlta ? this.crear.isPending() : this.modificar.isPending()));
  protected readonly error = computed(() => (this.esAlta ? this.crear.error() : this.modificar.error()));

  protected readonly requierePersona = computed(() => this.modelo().rol === CuentaRolesItem.Usuario);

  constructor() {
    // La persona ya vinculada se muestra con su nombre en cuanto se carga (si no se eligio otra mientras tanto).
    effect(() => {
      const data = this.vinculado.data();
      if (!data) return;
      untracked(() => {
        const persona = this.formulario.persona().value;
        if (persona()?.key === this.usuarioId)
          persona.set({ set: 'Usuarios', key: this.usuarioId!, label: displayEntity(data, 'Usuario') });
      });
    });
  }

  private guardar(): void {
    const v = this.schema.parse(this.modelo());
    const nueva = this.requierePersona() && v.modoPersona === 'nueva';
    const usuarioId = !nueva && v.persona ? Number(v.persona.key) : null;
    const nuevoUsuario = nueva
      ? { nombre: v.nombre, apellido: v.apellido, numeroDocumento: v.numeroDocumento }
      : undefined;
    const email = v.email || null;
    const alTerminar = {
      onSuccess: async () => {
        await refrescarCuentas(this.queryClient);
        this.notificaciones.show(this.esAlta ? 'Cuenta creada.' : 'Cuenta actualizada.');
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
