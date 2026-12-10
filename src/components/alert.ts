import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type ColorEstado = 'red' | 'yellow' | 'orange' | 'green' | 'gray';

export const CLASE_ESTADO: Record<ColorEstado, string> = {
  red: 'rojo',
  yellow: 'amarillo',
  orange: 'naranja',
  green: 'verde',
  gray: 'gris',
};

/** Aviso con titulo opcional y fondo suave del color del estado (Material no trae un componente de alerta). */
@Component({
  selector: 'app-alert',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'alert', '[class]': 'clase()' },
  template: `
    @if (title()) {
      <div class="titulo">{{ title() }}</div>
    }
    <div class="contenido"><ng-content /></div>
  `,
  styles: `
    :host {
      display: block;
      padding: 12px 16px;
      border-radius: 4px;
      background: var(--fondo);
      font-size: 0.875rem;
      line-height: 1.55;
    }
    .titulo {
      color: var(--color);
      font-weight: 700;
      margin-bottom: 4px;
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
export class Alert {
  readonly color = input<ColorEstado>('red');
  readonly title = input<string>();
  protected readonly clase = computed(() => CLASE_ESTADO[this.color()]);
}
