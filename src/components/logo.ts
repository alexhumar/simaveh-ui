import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Marca de SiMaVeh: un cartel vial (cuadrado redondeado en azul petroleo) con una ruta en perspectiva.
 * Es decorativa: siempre va junto al nombre. El mismo dibujo esta en `public/favicon.svg`.
 */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="7" fill="#1c5d78" />
      <path d="M10 26.5 14.4 6.5M22 26.5 17.6 6.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round" />
      <path d="M16 25v-3.2M16 18v-2.6M16 12.2v-1.8" stroke="#f2b705" stroke-width="2" stroke-linecap="round" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
    }
  `,
})
export class Logo {
  readonly size = input(28);
}
