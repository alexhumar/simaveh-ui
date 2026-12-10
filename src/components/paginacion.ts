import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconChevronLeft from '@tabler/icons-angular/icons/IconChevronLeft';
import IconChevronRight from '@tabler/icons-angular/icons/IconChevronRight';
import { PUNTOS, itemsPaginacion } from '../lib/paginacion';

/**
 * Paginacion con numeros de pagina, anterior y siguiente (`mat-paginator` no muestra numeros de pagina).
 * `value` es la pagina actual (desde 1); `change` emite la elegida.
 */
@Component({
  selector: 'app-paginacion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TablerIconComponent],
  host: { '[class.chica]': "size() === 'sm'" },
  template: `
    <nav aria-label="Paginación">
      <button
        type="button"
        class="control"
        aria-label="Página anterior"
        [disabled]="value() <= 1"
        (click)="ir(value() - 1)"
      >
        <tabler-icon [icon]="IconChevronLeft" [size]="16" aria-hidden="true" />
      </button>
      @for (item of items(); track $index) {
        @if (item === PUNTOS) {
          <span class="puntos" aria-hidden="true">…</span>
        } @else {
          <button
            type="button"
            class="control"
            [class.activa]="item === value()"
            [attr.aria-current]="item === value() ? 'page' : null"
            (click)="ir(item)"
          >
            {{ item }}
          </button>
        }
      }
      <button
        type="button"
        class="control"
        aria-label="Página siguiente"
        [disabled]="value() >= total()"
        (click)="ir(value() + 1)"
      >
        <tabler-icon [icon]="IconChevronRight" [size]="16" aria-hidden="true" />
      </button>
    </nav>
  `,
  styles: `
    nav {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      --alto: 32px;
    }
    :host(.chica) nav {
      gap: 6px;
      --alto: 26px;
    }
    .control {
      min-width: var(--alto);
      height: var(--alto);
      padding: 0 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 4px;
      background: var(--mat-sys-surface);
      color: var(--mat-sys-on-surface);
      font: inherit;
      font-size: 0.875rem;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
    }
    .control:hover:not(:disabled):not(.activa) {
      background: var(--mat-sys-surface-container-high);
    }
    .control:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
    .control.activa {
      background: var(--mat-sys-primary);
      border-color: var(--mat-sys-primary);
      color: var(--mat-sys-on-primary);
    }
    .control:focus-visible {
      outline: 2px solid var(--mat-sys-primary);
      outline-offset: 1px;
    }
    .puntos {
      min-width: var(--alto);
      height: var(--alto);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
  `,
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
