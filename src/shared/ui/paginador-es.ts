import { Injectable } from '@angular/core';
import { MatPaginatorIntl } from '@angular/material/paginator';

const numero = new Intl.NumberFormat('es-AR');

/** Textos de `mat-paginator` en castellano. El rango incluye el total: "26 – 50 de 1.234". */
@Injectable()
export class PaginadorEs extends MatPaginatorIntl {
  override itemsPerPageLabel = 'Filas por página';
  override nextPageLabel = 'Página siguiente';
  override previousPageLabel = 'Página anterior';
  override firstPageLabel = 'Primera página';
  override lastPageLabel = 'Última página';

  override getRangeLabel = (pagina: number, filas: number, total: number): string => {
    if (total === 0) return '0 de 0';
    const desde = pagina * filas + 1;
    return `${numero.format(desde)} – ${numero.format(Math.min(desde + filas - 1, total))} de ${numero.format(total)}`;
  };
}
