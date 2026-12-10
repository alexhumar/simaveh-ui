import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { formatearPatente } from '../lib/patente';

/**
 * Patente presentada como una placa Mercosur: fondo blanco, franja azul y caracteres negros, igual en modo claro
 * y oscuro (las placas reales no cambian de color). Es el unico elemento "de marca" de la interfaz.
 */
@Component({
  selector: 'app-patente',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'size()' },
  template: `
    <span class="franja" aria-hidden="true"></span>
    <span class="texto">{{ texto() }}</span>
  `,
  styles: `
    :host {
      display: inline-flex;
      flex-direction: column;
      vertical-align: middle;
      background: #fff;
      color: #000;
      border: 1.5px solid #000;
      border-radius: 4px;
      overflow: hidden;
      line-height: 1.1;
    }
    .franja {
      height: 4px;
      background: #003399;
    }
    .texto {
      padding: 1px 6px 2px;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.08em;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    :host(.lg) {
      border-width: 2px;
      border-radius: 6px;
    }
    :host(.lg) .franja {
      height: 7px;
    }
    :host(.lg) .texto {
      padding: 3px 14px 4px;
      font-size: 26px;
    }
  `,
})
export class Patente {
  readonly valor = input.required<string>();
  readonly size = input<'sm' | 'lg'>('sm');
  protected readonly texto = computed(() => formatearPatente(this.valor()));
}
