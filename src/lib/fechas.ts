import { format, formatISO, parseISO } from 'date-fns';

/**
 * ISO 8601 de la API -> texto de un `<input type="datetime-local">`, en la hora local (`2026-11-27T19:00`). Los segundos
 * y milisegundos solo se escriben si los hay: asi editar otro campo no los recorta.
 */
export function isoALocal(iso: string | null | undefined): string {
  if (!iso) return '';
  const fecha = parseISO(iso);
  const precision = fecha.getMilliseconds() ? ':ss.SSS' : fecha.getSeconds() ? ':ss' : '';
  return format(fecha, `yyyy-MM-dd'T'HH:mm${precision}`);
}

/** Texto de un `datetime-local` -> ISO 8601 con la zona horaria local (`2026-11-27T19:00:00-03:00`); vacio -> null. */
export function localAIso(local: string): string | null {
  if (!local) return null;
  const fecha = parseISO(local);
  return fecha.getMilliseconds() ? format(fecha, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx") : formatISO(fecha);
}
