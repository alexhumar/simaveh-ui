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
  templateUrl: './page-header.html',
  styleUrl: './page-header.css',
})
export class PageHeader {
  private readonly router = inject(Router);
  readonly title = input<string>('');
  readonly migas = input<Miga[]>([]);
  protected destino(url: string): UrlTree {
    return this.router.parseUrl(url);
  }
}
