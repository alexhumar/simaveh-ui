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
  templateUrl: './alert.html',
  styleUrl: './alert.css',
})
export class Alert {
  readonly color = input<ColorEstado>('red');
  readonly title = input<string>();
  protected readonly clase = computed(() => CLASE_ESTADO[this.color()]);
}
