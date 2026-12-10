import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButton, RouterLink],
  template: `
    <h2>Página no encontrada</h2>
    <p class="tenue">La dirección no corresponde a ninguna sección.</p>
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
export class NotFound {}
