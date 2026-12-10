import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Marca de SiMaVeh: un cartel vial (cuadrado redondeado en azul petroleo) con una ruta en perspectiva.
 * Es decorativa: siempre va junto al nombre. El mismo dibujo esta en `public/favicon.svg`.
 */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './logo.html',
  styleUrl: './logo.css',
})
export class Logo {
  readonly size = input(28);
}
