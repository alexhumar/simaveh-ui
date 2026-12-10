import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormField, form, validateStandardSchema } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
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
import { QueryClient } from '@tanstack/angular-query';
import { z } from 'zod';
import { injectRestablecerPassword } from '../../api/generated/endpoints/cuentas/cuentas';
import type { Cuenta } from '../../api/generated/model/cuenta';
import { Notificaciones } from '../../app/notificaciones';
import { ApiErrorAlert } from '../../components/api-error-alert';
import { VerPassword } from '../../components/ver-password';
import { ErroresAlEnviar, mensajeError } from '../../lib/formularios';
import { POLITICA_PASSWORD } from '../auth/politica-password';
import { refrescarCuentas } from './refrescar-cuentas';

const passwordConConfirmacion = z
  .object({ password: z.string().min(1, 'Ingresá la contraseña.'), confirmacion: z.string() })
  .refine((v) => v.password === v.confirmacion, { path: ['confirmacion'], message: 'Las contraseñas no coinciden.' });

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
  templateUrl: './restablecer-password-dialog.html',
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
