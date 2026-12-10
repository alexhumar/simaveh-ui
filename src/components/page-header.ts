import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Router, RouterLink, type UrlTree } from '@angular/router';

export interface Miga {
  label: string;
  /** URL de destino (puede llevar query string). Sin destino, la miga es solo texto. */
  to?: string;
}

/**
 * Encabezado comun de las pantallas: migas, titulo y acciones.
 * - `title`: texto del titulo (h2). Para otro contenido (ej. una patente) se proyecta un elemento con `titulo`.
 * - `migas`: hasta la pantalla actual, sin incluirla (la pantalla actual es el titulo).
 * - Contenido proyectado con `descripcion` (debajo del titulo) y `acciones` (botones a la derecha).
 */
@Component({
  selector: 'app-page-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <div class="texto">
      @if (migas().length) {
        <nav aria-label="Ubicación" class="migas">
          @for (m of migas(); track $index) {
            @if (!$first) {
              <span class="separador" aria-hidden="true">›</span>
            }
            @if (m.to) {
              <a [routerLink]="destino(m.to)">{{ m.label }}</a>
            } @else {
              <span class="tenue">{{ m.label }}</span>
            }
          }
        </nav>
      }
      <h2>
        {{ title() }}
        <ng-content select="[titulo]" />
      </h2>
      <ng-content select="[descripcion]" />
    </div>
    <div class="acciones">
      <ng-content select="[acciones]" />
    </div>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-end;
      gap: 12px;
    }
    .texto {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .migas {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      font-size: 0.875rem;
    }
    .separador {
      margin: 0 6px;
      color: var(--texto-tenue);
    }
    .acciones {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .acciones:empty {
      display: none;
    }
  `,
})
export class PageHeader {
  private readonly router = inject(Router);
  readonly title = input<string>('');
  readonly migas = input<Miga[]>([]);
  protected destino(url: string): UrlTree {
    return this.router.parseUrl(url);
  }
}
