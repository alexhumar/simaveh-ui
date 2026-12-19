import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { formatearPatente } from '../../../lib/patente';

/**
 * Patente presentada como una placa Mercosur: fondo blanco, franja azul y caracteres negros, igual en modo claro
 * y oscuro (las placas reales no cambian de color). Es el unico elemento "de marca" de la interfaz.
 */
@Component({
  selector: 'app-patente',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'size()' },
  templateUrl: './patente.html',
  styleUrl: './patente.css',
})
export class Patente {
  readonly valor = input.required<string>();
  readonly size = input<'sm' | 'lg'>('sm');
  protected readonly texto = computed(() => formatearPatente(this.valor()));
}
