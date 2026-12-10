import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormField, form, validateStandardSchema } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatError, MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { z } from 'zod';
import { AuthService } from '../../auth/auth.service';
import { destinoSeguro } from '../../auth/guards';
import { ColorSchemeToggle } from '../../components/color-scheme-toggle';
import { Logo } from '../../components/logo';
import { ApiErrorAlert } from '../../components/query-state';
import { VerPassword } from '../../components/ver-password';
import { ErroresAlEnviar, mensajeError } from '../../lib/formularios';

const loginSchema = z.object({
  usuario: z.string().trim().min(1, 'Ingresá el usuario.'),
  password: z.string().min(1, 'Ingresá la contraseña.'),
});

@Component({
  selector: 'app-login-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ErroresAlEnviar, { provide: ErrorStateMatcher, useExisting: ErroresAlEnviar }],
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
  template: `
    <div class="esquina"><app-color-scheme-toggle /></div>
    <mat-card class="tarjeta">
      <form class="stack" (submit)="enviar($event)" novalidate>
        <div class="marca">
          <app-logo [size]="44" />
          <div>
            <h2>SiMaVeh</h2>
            <div class="tenue texto-chico">Registro de mantenimientos vehiculares</div>
          </div>
        </div>
        <mat-form-field>
          <mat-label>Usuario</mat-label>
          <input matInput [formField]="formulario.usuario" autocomplete="username" autofocus />
          <mat-error>{{ mensajeError(formulario.usuario) }}</mat-error>
        </mat-form-field>
        <mat-form-field>
          <mat-label>Contraseña</mat-label>
          <input #pw matInput type="password" [formField]="formulario.password" autocomplete="current-password" />
          <app-ver-password matSuffix [input]="pw" />
          <mat-error>{{ mensajeError(formulario.password) }}</mat-error>
        </mat-form-field>
        @if (error() !== null) {
          <app-api-error-alert [error]="error()" title="No se pudo iniciar sesión" />
        }
        <button matButton="filled" type="submit" class="ancho-completo" [disabled]="enviando()">
          @if (enviando()) {
            <mat-progress-spinner class="boton-spinner" mode="indeterminate" diameter="16" />
          }
          Ingresar
        </button>
      </form>
    </mat-card>
  `,
  styles: `
    :host {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 16px;
      box-sizing: border-box;
    }
    .esquina {
      position: absolute;
      top: 16px;
      right: 16px;
    }
    .tarjeta {
      width: 380px;
      max-width: 100%;
      padding: 32px;
      box-sizing: border-box;
    }
    .marca {
      display: flex;
      align-items: center;
      gap: 12px;
    }
  `,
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

  protected async enviar(evento: Event): Promise<void> {
    evento.preventDefault();
    this.errores.enviado.set(true);
    if (this.formulario().invalid()) return;
    const { usuario, password } = loginSchema.parse(this.modelo());
    this.error.set(null);
    this.enviando.set(true);
    try {
      await this.auth.login(usuario, password);
      const volver = destinoSeguro(this.route.snapshot.queryParamMap.get('volver'));
      await this.router.navigateByUrl(volver, { replaceUrl: true });
    } catch (e) {
      this.error.set(e);
    } finally {
      this.enviando.set(false);
    }
  }
}
