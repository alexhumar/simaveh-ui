import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';

/** La cuenta no tiene permiso para esta pantalla (la API igual lo rechazaria con 403). */
@Component({
  selector: 'app-sin-acceso',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButton, RouterLink],
  template: `
    <h2>Sin acceso</h2>
    <p class="tenue">Tu cuenta no tiene permiso para realizar esta acción.</p>
    <a matButton="filled" routerLink="/">Volver al inicio</a>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      padding: 32px 0;
    }
    p {
      margin: 0;
    }
  `,
})
export class SinAcceso {}
