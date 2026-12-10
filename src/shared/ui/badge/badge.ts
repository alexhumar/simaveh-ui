import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CLASE_ESTADO, type ColorEstado } from '../alert/alert';

/** Insignia de estado: texto en mayusculas sobre un fondo suave (o solo borde con `variant="outline"`). */
@Component({
  selector: 'app-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'clase()' },
  templateUrl: './badge.html',
  styleUrl: './badge.css',
})
export class Badge {
  readonly color = input<ColorEstado>('gray');
  readonly variant = input<'light' | 'outline'>('light');
  readonly size = input<'xs' | 'md'>('md');
  protected readonly clase = computed(() => `${CLASE_ESTADO[this.color()]} ${this.variant()} ${this.size()}`);
}
