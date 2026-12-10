import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormField, form, validateStandardSchema } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialogActions, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { MatError, MatFormField, MatHint, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { z } from 'zod';
import { injectCambiarPassword } from '../../api/generated/endpoints/auth/auth';
import { Notificaciones } from '../../app/notificaciones';
import { AuthService } from '../../auth/auth.service';
import { ApiErrorAlert } from '../../components/query-state';
import { VerPassword } from '../../components/ver-password';
import { ErroresAlEnviar, mensajeError } from '../../lib/formularios';
import { POLITICA_PASSWORD } from './politica-password';

const schema = z
  .object({
    passwordActual: z.string().min(1, 'Ingresá la contraseña actual.'),
    passwordNueva: z.string().min(1, 'Ingresá la contraseña nueva.'),
    confirmacion: z.string(),
  })
  .refine((v) => v.passwordNueva === v.confirmacion, {
    path: ['confirmacion'],
    message: 'Las contraseñas no coinciden.',
  });

/**
 * Cambio de la contraseña propia. La política la valida la API. Se carga en diferido al abrirse (arrastra zod),
 * y cada apertura arranca con el formulario limpio.
 */
@Component({
  selector: 'app-cambiar-password-dialog',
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
    <h2 mat-dialog-title>Cambiar contraseña</h2>
    <form (submit)="enviar($event)" novalidate>
      <mat-dialog-content class="stack">
        <mat-form-field>
          <mat-label>Contraseña actual</mat-label>
          <input
            #actual
            matInput
            type="password"
            [formField]="formulario.passwordActual"
            autocomplete="current-password"
          />
          <app-ver-password matSuffix [input]="actual" />
          <mat-error>{{ mensajeError(formulario.passwordActual) }}</mat-error>
        </mat-form-field>
        <mat-form-field>
          <mat-label>Contraseña nueva</mat-label>
          <input #nueva matInput type="password" [formField]="formulario.passwordNueva" autocomplete="new-password" />
          <app-ver-password matSuffix [input]="nueva" />
          <mat-hint>{{ POLITICA_PASSWORD }}</mat-hint>
          <mat-error>{{ mensajeError(formulario.passwordNueva) }}</mat-error>
        </mat-form-field>
        <mat-form-field>
          <mat-label>Repetir contraseña nueva</mat-label>
          <input #repetir matInput type="password" [formField]="formulario.confirmacion" autocomplete="new-password" />
          <app-ver-password matSuffix [input]="repetir" />
          <mat-error>{{ mensajeError(formulario.confirmacion) }}</mat-error>
        </mat-form-field>
        @if (cambiar.error(); as error) {
          <app-api-error-alert [error]="error" title="No se pudo cambiar la contraseña" />
        }
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button matButton="outlined" type="button" (click)="ref.close()">Cancelar</button>
        <button matButton="filled" type="submit" [disabled]="cambiar.isPending()">
          @if (cambiar.isPending()) {
            <mat-progress-spinner class="boton-spinner" mode="indeterminate" diameter="16" />
          }
          Guardar
        </button>
      </mat-dialog-actions>
    </form>
  `,
})
export class CambiarPasswordDialog {
  protected readonly ref = inject(MatDialogRef);
  private readonly auth = inject(AuthService);
  private readonly notificaciones = inject(Notificaciones);
  private readonly errores = inject(ErroresAlEnviar);

  protected readonly modelo = signal({ passwordActual: '', passwordNueva: '', confirmacion: '' });
  protected readonly formulario = form(this.modelo, (p) => validateStandardSchema(p, schema));
  protected readonly cambiar = injectCambiarPassword();
  protected readonly mensajeError = mensajeError;
  protected readonly POLITICA_PASSWORD = POLITICA_PASSWORD;

  protected enviar(evento: Event): void {
    evento.preventDefault();
    this.errores.enviado.set(true);
    if (this.formulario().invalid()) return;
    const { passwordActual, passwordNueva } = this.modelo();
    this.cambiar.mutate(
      { data: { passwordActual, passwordNueva } },
      {
        // El cambio invalida el token anterior: la API devuelve una sesion nueva y se guarda.
        onSuccess: (respuesta) => {
          this.auth.actualizarSesion(respuesta);
          this.notificaciones.show({ color: 'green', message: 'Contraseña actualizada.' });
          this.ref.close();
        },
      },
    );
  }
}
