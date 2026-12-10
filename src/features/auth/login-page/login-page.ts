import { ChangeDetectionStrategy, Component, effect, inject, signal, untracked } from '@angular/core';
import { FormField, form, validateStandardSchema } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatError, MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { z } from 'zod';
import { AuthService } from '../../../core/auth/auth.service';
import { destinoSeguro } from '../../../core/auth/guards';
import { ColorSchemeToggle } from '../../../layout/color-scheme-toggle/color-scheme-toggle';
import { Logo } from '../../../shared/ui/logo/logo';
import { ApiErrorAlert } from '../../../shared/ui/api-error-alert/api-error-alert';
import { VerPassword } from '../../../shared/forms/ver-password/ver-password';
import { ErroresAlEnviar, mensajeError, provideErroresAlEnviar } from '../../../shared/forms/errores-al-enviar';

const loginSchema = z.object({
  usuario: z.string().trim().min(1, 'Ingresá el usuario.'),
  password: z.string().min(1, 'Ingresá la contraseña.'),
});

@Component({
  selector: 'app-login-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideErroresAlEnviar()],
  imports: [
    FormField,
    MatButton,
    MatCard,
    MatError,
    MatFormField,
    MatInput,
    MatLabel,
    MatProgressSpinner,
    MatSuffix,
    ApiErrorAlert,
    ColorSchemeToggle,
    Logo,
    VerPassword,
  ],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly errores = inject(ErroresAlEnviar);

  protected readonly modelo = signal({ usuario: '', password: '' });
  protected readonly formulario = form(this.modelo, (p) => validateStandardSchema(p, loginSchema));
  protected readonly error = signal<unknown>(null);
  protected readonly enviando = signal(false);
  protected readonly mensajeError = mensajeError;

  constructor() {
    // Con sesion abierta, /login va directo al destino (specs/03): al iniciarla con este formulario y tambien cuando
    // la inicia otra pestaña (AuthService la lee del evento `storage`).
    effect(() => {
      if (!this.auth.cuenta()) return;
      const volver = destinoSeguro(this.route.snapshot.queryParamMap.get('volver'));
      untracked(() => void this.router.navigateByUrl(volver, { replaceUrl: true }));
    });
  }

  protected async enviar(evento: Event): Promise<void> {
    evento.preventDefault();
    this.errores.enviado.set(true);
    if (this.formulario().invalid()) return;
    const { usuario, password } = loginSchema.parse(this.modelo());
    this.error.set(null);
    this.enviando.set(true);
    try {
      // La navegacion al destino la hace el effect del constructor, al quedar la cuenta.
      await this.auth.login(usuario, password);
    } catch (e) {
      this.error.set(e);
    } finally {
      this.enviando.set(false);
    }
  }
}
