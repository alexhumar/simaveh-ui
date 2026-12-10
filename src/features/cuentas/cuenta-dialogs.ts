import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormField, form, required, validateStandardSchema, type LogicFn } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { ErrorStateMatcher } from '@angular/material/core';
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
import {
  getListCuentasQueryKey,
  injectCreateCuenta,
  injectRestablecerPassword,
  injectUpdateCuenta,
} from '../../api/generated/endpoints/cuentas/cuentas';
import type { EntitySet } from '../../api/generated/entities';
import type { Cuenta } from '../../api/generated/model/cuenta';
import { CuentaRolesItem } from '../../api/generated/model/cuentaRolesItem';
import { Notificaciones } from '../../app/notificaciones';
import { ApiErrorAlert } from '../../components/query-state';
import { VerPassword } from '../../components/ver-password';
import { displayEntity } from '../../entities/registry';
import { ErroresAlEnviar, mensajeError } from '../../lib/formularios';
import { POLITICA_PASSWORD } from '../auth/politica-password';
import { EntitySelect, type EntityRef } from '../entities/entity-select';
import { injectEntity } from '../entities/entity-queries';

const ROLES = Object.values(CuentaRolesItem);

/** Vuelve a leer la lista de cuentas despues de una modificacion. */
export function refrescarCuentas(queryClient: QueryClient) {
  return queryClient.invalidateQueries({ queryKey: getListCuentasQueryKey() });
}

const passwordConConfirmacion = z
  .object({ password: z.string().min(1, 'Ingresá la contraseña.'), confirmacion: z.string() })
  .refine((v) => v.password === v.confirmacion, { path: ['confirmacion'], message: 'Las contraseñas no coinciden.' });

// ---- Alta y edicion ----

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

/** Reglas que dependen del modo: en el alta, usuario y contraseña; con rol Usuario y persona nueva, sus datos. */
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
  providers: [ErroresAlEnviar, { provide: ErrorStateMatcher, useExisting: ErroresAlEnviar }],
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
  template: `
    <h2 mat-dialog-title>{{ cuenta ? 'Editar cuenta ' + cuenta.usuario : 'Nueva cuenta' }}</h2>
    <form (submit)="enviar($event)" novalidate>
      <mat-dialog-content class="stack">
        @if (!cuenta) {
          <mat-form-field>
            <mat-label>Usuario</mat-label>
            <input matInput autocomplete="off" [formField]="formulario.usuario" />
            <mat-error>{{ mensajeError(formulario.usuario) }}</mat-error>
          </mat-form-field>
        }
        <mat-form-field>
          <mat-label>Email</mat-label>
          <input matInput type="email" [formField]="formulario.email" />
          <mat-error>{{ mensajeError(formulario.email) }}</mat-error>
        </mat-form-field>
        @if (!cuenta) {
          <mat-form-field>
            <mat-label>Contraseña inicial</mat-label>
            <input #pw matInput type="password" autocomplete="new-password" [formField]="formulario.password" />
            <app-ver-password matSuffix [input]="pw" />
            <mat-hint>{{ POLITICA_PASSWORD }} El titular deberá cambiarla.</mat-hint>
            <mat-error>{{ mensajeError(formulario.password) }}</mat-error>
          </mat-form-field>
          <mat-form-field>
            <mat-label>Repetir contraseña</mat-label>
            <input #rep matInput type="password" autocomplete="new-password" [formField]="formulario.confirmacion" />
            <app-ver-password matSuffix [input]="rep" />
            <mat-error>{{ mensajeError(formulario.confirmacion) }}</mat-error>
          </mat-form-field>
        }
        <mat-form-field>
          <mat-label>Rol</mat-label>
          <mat-select [formField]="formulario.rol">
            @for (r of ROLES; track r) {
              <mat-option [value]="r">{{ r }}</mat-option>
            }
          </mat-select>
        </mat-form-field>
        @if (requierePersona()) {
          <mat-button-toggle-group
            hideSingleSelectionIndicator
            aria-label="Persona vinculada"
            [value]="modelo().modoPersona"
            (change)="setModoPersona($event.value)"
          >
            <mat-button-toggle value="existente">Persona existente</mat-button-toggle>
            <mat-button-toggle value="nueva">Crear persona nueva</mat-button-toggle>
          </mat-button-toggle-group>
        }
        @if (requierePersona() && modelo().modoPersona === 'nueva') {
          <div class="persona-nueva">
            <mat-form-field>
              <mat-label>Nombre</mat-label>
              <input matInput [formField]="formulario.nombre" />
              <mat-error>{{ mensajeError(formulario.nombre) }}</mat-error>
            </mat-form-field>
            <mat-form-field>
              <mat-label>Apellido</mat-label>
              <input matInput [formField]="formulario.apellido" />
              <mat-error>{{ mensajeError(formulario.apellido) }}</mat-error>
            </mat-form-field>
            <mat-form-field>
              <mat-label>Documento</mat-label>
              <input matInput [formField]="formulario.numeroDocumento" />
              <mat-error>{{ mensajeError(formulario.numeroDocumento) }}</mat-error>
            </mat-form-field>
          </div>
        } @else {
          <app-entity-select
            label="Persona vinculada (Usuario)"
            [sets]="['Usuarios']"
            [value]="personaActual()"
            (valueChange)="setPersona($event)"
            [placeholder]="requierePersona() ? 'Elegí una persona' : 'Sin vincular'"
            [clearable]="!requierePersona()"
            [withAsterisk]="requierePersona()"
            [error]="faltaPersona() ? 'Una cuenta con rol Usuario tiene que estar vinculada a una persona.' : undefined"
          />
        }
        <div class="tenue texto-xs ayuda">
          {{
            requierePersona()
              ? 'La cuenta ve y gestiona solo los datos de esta persona (sus vehículos, services y mantenimientos).'
              : 'Opcional para administradores.'
          }}
        </div>
        @if (cuenta) {
          <mat-slide-toggle [formField]="formulario.bloqueada">Bloqueada (no puede iniciar sesión)</mat-slide-toggle>
        }
        @if (error(); as error) {
          <app-api-error-alert [error]="error" title="No se pudo guardar" />
        }
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button matButton="outlined" type="button" (click)="ref.close()">Cancelar</button>
        <button matButton="filled" type="submit" [disabled]="pendiente()">
          @if (pendiente()) {
            <mat-progress-spinner class="boton-spinner" mode="indeterminate" diameter="16" />
          }
          Guardar
        </button>
      </mat-dialog-actions>
    </form>
  `,
  styles: `
    .persona-nueva {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
    }
    .ayuda {
      margin-top: -8px;
    }
  `,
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
    // `required` marca los obligatorios (asterisco); los mensajes son los mismos del schema.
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
    if (this.formulario().invalid()) return;
    const v = this.schema.parse(this.modelo());
    // Una cuenta de rol Usuario tiene que quedar vinculada a una persona (la API tambien lo exige).
    const requierePersona = this.requierePersona();
    const nueva = requierePersona && v.modoPersona === 'nueva';
    const personaActual = this.personaActual();
    if (requierePersona && !nueva && !personaActual) {
      this.faltaPersona.set(true);
      return;
    }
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

// ---- Restablecer contraseña ----

@Component({
  selector: 'app-restablecer-password-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ErroresAlEnviar, { provide: ErrorStateMatcher, useExisting: ErroresAlEnviar }],
  imports: [
    FormField,
    MatButton,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    MatError,
    MatFormField,
    MatHint,
    MatInput,
    MatLabel,
    MatProgressSpinner,
    MatSuffix,
    ApiErrorAlert,
    VerPassword,
  ],
  template: `
    <h2 mat-dialog-title>Restablecer contraseña de {{ cuenta.usuario }}</h2>
    <form (submit)="enviar($event)" novalidate>
      <mat-dialog-content class="stack">
        <div class="tenue texto-chico">
          La cuenta queda marcada para que el titular cambie la contraseña al ingresar.
        </div>
        <mat-form-field>
          <mat-label>Contraseña nueva</mat-label>
          <input #pw matInput type="password" autocomplete="new-password" [formField]="formulario.password" />
          <app-ver-password matSuffix [input]="pw" />
          <mat-hint>{{ POLITICA_PASSWORD }}</mat-hint>
          <mat-error>{{ mensajeError(formulario.password) }}</mat-error>
        </mat-form-field>
        <mat-form-field>
          <mat-label>Repetir contraseña</mat-label>
          <input #rep matInput type="password" autocomplete="new-password" [formField]="formulario.confirmacion" />
          <app-ver-password matSuffix [input]="rep" />
          <mat-error>{{ mensajeError(formulario.confirmacion) }}</mat-error>
        </mat-form-field>
        @if (restablecer.error(); as error) {
          <app-api-error-alert [error]="error" title="No se pudo restablecer" />
        }
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button matButton="outlined" type="button" (click)="ref.close()">Cancelar</button>
        <button matButton="filled" type="submit" [disabled]="restablecer.isPending()">
          @if (restablecer.isPending()) {
            <mat-progress-spinner class="boton-spinner" mode="indeterminate" diameter="16" />
          }
          Restablecer
        </button>
      </mat-dialog-actions>
    </form>
  `,
})
export class RestablecerPasswordDialog {
  protected readonly ref = inject(MatDialogRef);
  private readonly queryClient = inject(QueryClient);
  private readonly notificaciones = inject(Notificaciones);
  private readonly errores = inject(ErroresAlEnviar);
  protected readonly cuenta = inject<{ cuenta: Cuenta }>(MAT_DIALOG_DATA).cuenta;

  protected readonly POLITICA_PASSWORD = POLITICA_PASSWORD;
  protected readonly mensajeError = mensajeError;
  protected readonly modelo = signal({ password: '', confirmacion: '' });
  protected readonly formulario = form(this.modelo, (p) => validateStandardSchema(p, passwordConConfirmacion));
  protected readonly restablecer = injectRestablecerPassword();

  protected enviar(evento: Event): void {
    evento.preventDefault();
    this.errores.enviado.set(true);
    if (this.formulario().invalid()) return;
    this.restablecer.mutate(
      { id: this.cuenta.id, data: { password: this.modelo().password } },
      {
        onSuccess: async () => {
          await refrescarCuentas(this.queryClient);
          this.notificaciones.show({ color: 'green', message: `Contraseña de ${this.cuenta.usuario} restablecida.` });
          this.ref.close();
        },
      },
    );
  }
}
