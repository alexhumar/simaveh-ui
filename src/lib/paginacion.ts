/** Marca de paginas salteadas en la paginacion. */
export const PUNTOS = 'puntos';

export type ItemPaginacion = number | typeof PUNTOS;

const rango = (desde: number, hasta: number) => Array.from({ length: hasta - desde + 1 }, (_, i) => desde + i);

/**
 * Paginas a mostrar: la primera y la ultima, la actual con una vecina a cada lado, y puntos donde se saltean
 * paginas. Siempre son 7 elementos cuando hay mas de 7 paginas (el control no cambia de ancho al navegar).
 */
export function itemsPaginacion(total: number, activa: number, vecinas = 1, extremos = 1): ItemPaginacion[] {
  if (vecinas * 2 + 3 + extremos * 2 >= total) return rango(1, Math.max(total, 1));
  const izquierda = Math.max(activa - vecinas, extremos);
  const derecha = Math.min(activa + vecinas, total - extremos);
  const puntosIzquierda = izquierda > extremos + 2;
  const puntosDerecha = derecha < total - (extremos + 1);
  if (!puntosIzquierda && puntosDerecha) {
    return [...rango(1, vecinas * 2 + extremos + 2), PUNTOS, ...rango(total - extremos + 1, total)];
  }
  if (puntosIzquierda && !puntosDerecha) {
    return [...rango(1, extremos), PUNTOS, ...rango(total - (extremos + 1 + 2 * vecinas), total)];
  }
  return [...rango(1, extremos), PUNTOS, ...rango(izquierda, derecha), PUNTOS, ...rango(total - extremos + 1, total)];
}
