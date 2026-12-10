import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconChevronLeft from '@tabler/icons-angular/icons/IconChevronLeft';
import IconChevronRight from '@tabler/icons-angular/icons/IconChevronRight';
import { PUNTOS, itemsPaginacion } from '../../../lib/paginacion';

/**
 * Paginacion con numeros de pagina, anterior y siguiente (`mat-paginator` no muestra numeros de pagina).
 * `value` es la pagina actual (desde 1); `change` emite la elegida.
 */
@Component({
  selector: 'app-paginacion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TablerIconComponent],
  host: { '[class.chica]': "size() === 'sm'" },
  templateUrl: './paginacion.html',
  styleUrl: './paginacion.css',
})
export class Paginacion {
  readonly total = input.required<number>();
  readonly value = input.required<number>();
  readonly size = input<'sm' | 'md'>('md');
  readonly change = output<number>();

  protected readonly PUNTOS = PUNTOS;
  protected readonly IconChevronLeft = IconChevronLeft;
  protected readonly IconChevronRight = IconChevronRight;
  protected readonly items = computed(() => itemsPaginacion(this.total(), this.value()));

  protected ir(pagina: number): void {
    if (pagina >= 1 && pagina <= this.total() && pagina !== this.value()) this.change.emit(pagina);
  }
}
