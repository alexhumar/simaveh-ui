import { z } from 'zod';
import { fieldLabel } from '../../../entities/registry';
import type { Comparacion, FieldMeta, OperadorComparacion, ReglaAlMenosUno } from '../../../entities/types';
import { localAIso } from '../../../lib/fechas';

/**
 * Reglas de validacion del formulario. Todas salen del contrato (via la metadata generada): obligatoriedad, minimos,
 * maximos, largos y formatos de cada campo, y las reglas entre campos (comparaciones y "al menos uno"). Los textos se
 * recortan (y se pasan a mayusculas si la API los guarda asi) antes de validar, como hace la API.
 */

export const REQUIRED = 'Campo obligatorio.';

/** Schema zod de un campo: tipo, obligatoriedad, limites y largos. */
export function fieldSchema(field: FieldMeta, isKey: boolean): z.ZodType {
  switch (field.kind) {
    case 'string': {
      let s = z.string({ error: REQUIRED }).trim();
      if (field.mayusculas) s = s.toUpperCase();
      if (field.maxLength !== undefined) s = s.max(field.maxLength, `Máximo ${field.maxLength} caracteres.`);
      // El formato aplica solo si el campo tiene valor: un vacio es "obligatorio" o, si es opcional, null.
      const patron = field.pattern === undefined ? undefined : new RegExp(field.pattern);
      const conFormato = (t: z.ZodString) =>
        patron ? t.refine((v) => v === '' || patron.test(v), field.mensajePatron ?? 'Formato inválido.') : t;
      if (isKey || !field.nullable) {
        s = s.min(1, REQUIRED);
        if (field.minLength !== undefined && field.minLength > 1)
          s = s.min(field.minLength, `Mínimo ${field.minLength} caracteres.`);
        return conFormato(s);
      }
      // Opcional: vacio se guarda como null (un minimo de largo aplica solo si se completa).
      const minimo = field.minLength ?? 0;
      if (minimo > 1) s = s.refine((v) => v === '' || v.length >= minimo, `Mínimo ${minimo} caracteres.`);
      return conFormato(s)
        .transform((v) => (v === '' ? null : v))
        .nullable();
    }
    case 'integer':
    case 'decimal': {
      let n = z.number({ error: REQUIRED });
      if (field.kind === 'integer') n = n.int('Debe ser un número entero.');
      if (field.min !== undefined)
        n = field.minExclusive
          ? n.gt(field.min, `Tiene que ser mayor que ${field.min}.`)
          : n.min(field.min, `Mínimo ${field.min}.`);
      if (field.max !== undefined)
        n = field.maxExclusive
          ? n.lt(field.max, `Tiene que ser menor que ${field.max}.`)
          : n.max(field.max, `Máximo ${field.max}.`);
      return field.nullable ? n.nullable() : n;
    }
    case 'boolean':
      return z.boolean();
    case 'enum': {
      const e = z.enum(field.enumValues as [string, ...string[]], { error: REQUIRED });
      return field.nullable ? e.nullable() : e;
    }
    case 'datetime':
      // El campo edita texto local; a la API va en ISO con zona horaria.
      return (field.nullable ? z.string() : z.string().min(1, REQUIRED)).transform(localAIso);
  }
}

/** Valor de un campo del formulario listo para comparar, o null si esta vacio (la regla no aplica, como en la API). */
function comparable(field: FieldMeta, valor: unknown): number | string | null {
  if (valor == null || valor === '') return null;
  switch (field.kind) {
    case 'datetime': {
      // Texto local del input (yyyy-MM-ddTHH:mm): Date.parse lo interpreta en la hora local.
      const instante = Date.parse(String(valor));
      return Number.isNaN(instante) ? null : instante;
    }
    case 'integer':
    case 'decimal':
      return typeof valor === 'number' && Number.isFinite(valor) ? valor : null;
    default:
      return typeof valor === 'string' ? valor.trim() : String(valor);
  }
}

const CUMPLE: Record<OperadorComparacion, (a: number | string, b: number | string) => boolean> = {
  igual: (a, b) => a === b,
  distinto: (a, b) => a !== b,
  menor: (a, b) => a < b,
  menorOIgual: (a, b) => a <= b,
  mayor: (a, b) => a > b,
  mayorOIgual: (a, b) => a >= b,
};

const MENSAJES_FECHA: Record<OperadorComparacion, string> = {
  igual: 'Tiene que coincidir con',
  distinto: 'No puede coincidir con',
  menor: 'Tiene que ser anterior a',
  menorOIgual: 'No puede ser posterior a',
  mayor: 'Tiene que ser posterior a',
  mayorOIgual: 'No puede ser anterior a',
};

const MENSAJES: Record<OperadorComparacion, string> = {
  igual: 'Tiene que ser igual a',
  distinto: 'No puede ser igual a',
  menor: 'Tiene que ser menor que',
  menorOIgual: 'Tiene que ser menor o igual que',
  mayor: 'Tiene que ser mayor que',
  mayorOIgual: 'Tiene que ser mayor o igual que',
};

/**
 * Mensaje de error si el campo no cumple la comparacion con el otro campo (ej. Fecha fin >= Fecha inicio), o
 * undefined si la cumple o si alguno de los dos esta vacio.
 */
export function errorComparacion(
  field: FieldMeta,
  valor: unknown,
  comparacion: Comparacion,
  otro: FieldMeta,
  valorOtro: unknown,
): string | undefined {
  const a = comparable(field, valor);
  const b = comparable(otro, valorOtro);
  if (a === null || b === null || typeof a !== typeof b || CUMPLE[comparacion.operador](a, b)) return undefined;
  const mensajes = field.kind === 'datetime' ? MENSAJES_FECHA : MENSAJES;
  return `${mensajes[comparacion.operador]} «${fieldLabel(otro.name)}».`;
}

/** True si ninguno de los campos de la regla tiene valor. */
export const faltaAlMenosUno = (regla: ReglaAlMenosUno, valores: Record<string, unknown>) =>
  regla.campos.every((c) => valores[c] == null || (typeof valores[c] === 'string' && valores[c].trim() === ''));

/** Ej. "Completá al menos uno: Kilómetros, Días, Meses o Años." */
export function mensajeAlMenosUno(regla: ReglaAlMenosUno): string {
  const etiquetas = regla.campos.map(fieldLabel);
  const lista = etiquetas.length > 1 ? `${etiquetas.slice(0, -1).join(', ')} o ${etiquetas.at(-1)}` : etiquetas[0];
  return `Completá al menos uno: ${lista}.`;
}
