import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CLASE_ESTADO, type ColorEstado } from './alert';

/** Insignia de estado: texto en mayusculas sobre un fondo suave (o solo borde con `variant="outline"`). */
@Component({
  selector: 'app-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'clase()' },
  template: '<ng-content />',
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      height: 20px;
      padding: 0 8px;
      border-radius: 999px;
      font-size: 0.6875rem;
      font-weight: 700;
      letter-spacing: 0.025em;
      text-transform: uppercase;
      white-space: nowrap;
      color: var(--color);
      background: var(--fondo);
      border: 1px solid transparent;
    }
    :host(.xs) {
      height: 16px;
      padding: 0 6px;
      font-size: 0.5625rem;
    }
    :host(.outline) {
      background: transparent;
      border-color: var(--color);
    }
    :host(.rojo) {
      --color: var(--estado-rojo);
      --fondo: var(--estado-rojo-fondo);
    }
    :host(.amarillo) {
      --color: var(--estado-amarillo);
      --fondo: var(--estado-amarillo-fondo);
    }
    :host(.naranja) {
      --color: var(--estado-naranja);
      --fondo: var(--estado-naranja-fondo);
    }
    :host(.verde) {
      --color: var(--estado-verde);
      --fondo: var(--estado-verde-fondo);
    }
    :host(.gris) {
      --color: var(--estado-gris);
      --fondo: var(--estado-gris-fondo);
    }
  `,
})
export class Badge {
  readonly color = input<ColorEstado>('gray');
  readonly variant = input<'light' | 'outline'>('light');
  readonly size = input<'xs' | 'md'>('md');
  protected readonly clase = computed(() => `${CLASE_ESTADO[this.color()]} ${this.variant()} ${this.size()}`);
}
