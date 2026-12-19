const formato = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 20 });
const formatoSinMiles = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 20, useGrouping: false });

/** 1234.5 -> `1.234,5` (o `1234,5` sin miles); null -> vacio. */
export const formatearNumero = (valor: number | null, sinMiles = false): string =>
  valor === null ? '' : (sinMiles ? formatoSinMiles : formato).format(valor);

/** `1.234,5` -> 1234.5; vacio o incompleto (`-`) -> null. */
export function parsearNumero(texto: string): number | null {
  const limpio = texto.replace(/\./g, '').replace(',', '.');
  if (limpio === '' || limpio === '-' || limpio === '.') return null;
  const n = Number(limpio);
  return Number.isFinite(n) ? n : null;
}

/** Deja solo lo que puede formar un numero: digitos, puntos de miles, un signo adelante y una coma (si admite decimales). */
export function limpiarNumero(texto: string, entero: boolean): string {
  const limpio = texto.replace(entero ? /[^\d.-]/g : /[^\d.,-]/g, '').replace(/(?!^)-/g, '');
  return limpio.replace(/,(?=.*,)/g, '');
}
