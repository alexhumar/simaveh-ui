import { describe, expect, it } from 'vitest';
import { ENTITIES } from '../../../entities/registry';
import type { FieldMeta } from '../../../entities/types';
import { REQUIRED, errorComparacion, faltaAlMenosUno, fieldSchema, mensajeAlMenosUno } from './reglas';

const campo = (definicion: keyof typeof ENTITIES, nombre: string): FieldMeta =>
  ENTITIES[definicion].fields.find((f) => f.name === nombre)!;

const error = (field: FieldMeta, valor: unknown) => {
  const r = fieldSchema(field, false).safeParse(valor);
  return r.success ? undefined : r.error.issues[0]?.message;
};

describe('reglas del contrato en cada campo', () => {
  it('un texto obligatorio no acepta vacío ni solo espacios', () => {
    const patente = campo('Automoviles', 'Patente');
    expect(patente.nullable).toBe(false);
    expect(error(patente, '')).toBe(REQUIRED);
    expect(error(patente, '   ')).toBe(REQUIRED);
    expect(error(patente, 'AB123CD')).toBeUndefined();
  });

  it('un texto opcional con largo máximo: vacío es null y más largo da error', () => {
    const descripcion = campo('TiposDocumento', 'Descripcion');
    expect(fieldSchema(descripcion, false).parse('  ')).toBeNull();
    expect(error(descripcion, 'x'.repeat(100))).toBeUndefined();
    expect(error(descripcion, 'x'.repeat(101))).toBe('Máximo 100 caracteres.');
  });

  it('un mínimo exclusivo ("mayor que") no acepta el límite', () => {
    const kilometraje = campo('ServiciosReparadores', 'KilometrajeVehiculo');
    expect(error(kilometraje, 0)).toBe('Tiene que ser mayor que 0.');
    expect(error(kilometraje, 0.5)).toBeUndefined();
    expect(error(campo('Automoviles', 'AnioFabricacion'), 1890)).toBe('Tiene que ser mayor que 1890.');
    expect(error(campo('Automoviles', 'AnioFabricacion'), 1891)).toBeUndefined();
  });

  it('un mínimo inclusivo acepta el límite', () => {
    const kilometraje = campo('Automoviles', 'Kilometraje');
    expect(error(kilometraje, 0)).toBeUndefined();
    expect(error(kilometraje, -1)).toBe('Mínimo 0.');
  });

  it('un formato del contrato se valida sobre el valor recortado y, si corresponde, en mayúsculas', () => {
    const patente = campo('Automoviles', 'Patente');
    expect(patente.mayusculas).toBe(true);
    expect(fieldSchema(patente, false).parse(' ab123cd ')).toBe('AB123CD');
    expect(error(patente, 'ABC1234')).toBeUndefined();
    expect(error(patente, 'AB 12')).toBe(patente.mensajePatron);
    expect(patente.mensajePatron).toBe('La patente tiene que tener el formato AAA123, AA123BB o ABC1234.');
  });

  it('un código opcional con formato: vacío es null y, si se completa, tiene que cumplirlo', () => {
    const cpa = campo('Localidades', 'CPA');
    expect(cpa.nullable).toBe(true);
    expect(fieldSchema(cpa, false).parse('')).toBeNull();
    expect(fieldSchema(cpa, false).parse('b1876abc')).toBe('B1876ABC');
    expect(error(cpa, '1876')).toBeUndefined();
    expect(error(cpa, '187')).toBe(cpa.mensajePatron);
  });

  it('el teléfono es texto con prefijo y separadores, sin pasar a mayúsculas', () => {
    const numero = campo('Telefonos', 'Numero');
    expect(numero.kind).toBe('string');
    expect(numero.mayusculas).toBeUndefined();
    expect(error(numero, '+54 11 4444-5555')).toBeUndefined();
    expect(error(numero, '4444-ABCD')).toBe(numero.mensajePatron);
    expect(error(numero, '1'.repeat(21))).toBe('Máximo 20 caracteres.');
  });

  it('la clave de texto de la moneda: tres letras, en mayúsculas', () => {
    const id = ENTITIES.Monedas.fields.find((f) => f.name === 'Id')!;
    expect(fieldSchema(id, true).parse('usd')).toBe('USD');
    expect(fieldSchema(id, true).safeParse('US').error?.issues[0]?.message).toBe(id.mensajePatron);
  });

  it('un plazo opcional acepta vacío, pero no cero', () => {
    const dias = campo('PeriodicidadesMantenimiento', 'Dias');
    expect(error(dias, null)).toBeUndefined();
    expect(error(dias, 0)).toBe('Tiene que ser mayor que 0.');
  });
});

describe('comparación entre campos', () => {
  const inicio = campo('ServiciosReparadores', 'FechaInicio');
  const fin = campo('ServiciosReparadores', 'FechaFin');
  const [finMayorOIgual] = fin.comparaciones!;
  const [inicioMenorOIgual] = inicio.comparaciones!;

  it('el contrato compara las fechas del servicio en los dos sentidos', () => {
    expect(finMayorOIgual).toEqual({ operador: 'mayorOIgual', campo: 'FechaInicio' });
    expect(inicioMenorOIgual).toEqual({ operador: 'menorOIgual', campo: 'FechaFin' });
  });

  it('una fecha de fin anterior a la de inicio da error en los dos campos', () => {
    expect(errorComparacion(fin, '2026-03-10T10:00', finMayorOIgual!, inicio, '2026-03-10T10:01')).toBe(
      'No puede ser anterior a «Fecha inicio».',
    );
    expect(errorComparacion(inicio, '2026-03-10T10:01', inicioMenorOIgual!, fin, '2026-03-10T10:00')).toBe(
      'No puede ser posterior a «Fecha fin».',
    );
  });

  it('fechas iguales o en orden cumplen la regla', () => {
    expect(errorComparacion(fin, '2026-03-10T10:00', finMayorOIgual!, inicio, '2026-03-10T10:00')).toBeUndefined();
    expect(errorComparacion(fin, '2026-03-11T08:00', finMayorOIgual!, inicio, '2026-03-10T10:00')).toBeUndefined();
  });

  it('si falta alguno de los dos valores la regla no aplica (lo informa el obligatorio)', () => {
    expect(errorComparacion(fin, '', finMayorOIgual!, inicio, '2026-03-10T10:00')).toBeUndefined();
    expect(errorComparacion(fin, '2026-03-10T10:00', finMayorOIgual!, inicio, null)).toBeUndefined();
  });

  it('entre números usa "mayor" y "menor"', () => {
    const a: FieldMeta = { name: 'Maximo', kind: 'integer', nullable: false };
    const b: FieldMeta = { name: 'Minimo', kind: 'integer', nullable: false };
    expect(errorComparacion(a, 5, { operador: 'mayor', campo: 'Minimo' }, b, 5)).toBe(
      'Tiene que ser mayor que «Minimo».',
    );
    expect(errorComparacion(a, 6, { operador: 'mayor', campo: 'Minimo' }, b, 5)).toBeUndefined();
  });
});

describe('al menos uno', () => {
  const [plazos] = ENTITIES.PeriodicidadesMantenimiento.alMenosUno;

  it('el contrato declara los plazos de la periodicidad', () => {
    expect(plazos).toEqual({ campos: ['Kilometros', 'Dias', 'Meses', 'Anios'], nombre: 'Plazos' });
  });

  it('falta si ninguno tiene valor', () => {
    expect(faltaAlMenosUno(plazos!, { Kilometros: null, Dias: null, Meses: null, Anios: null })).toBe(true);
    expect(faltaAlMenosUno(plazos!, { Kilometros: null, Dias: null, Meses: 6, Anios: null })).toBe(false);
    // Un valor fuera de rango cuenta como cargado: lo informa su propia regla.
    expect(faltaAlMenosUno(plazos!, { Kilometros: 0, Dias: null, Meses: null, Anios: null })).toBe(false);
  });

  it('el mensaje nombra los campos', () => {
    expect(mensajeAlMenosUno(plazos!)).toBe('Completá al menos uno: Kilómetros, Días, Meses o Años.');
  });

  it('las entidades sin reglas entre campos tienen la lista vacía', () => {
    expect(ENTITIES.Marcas.alMenosUno).toEqual([]);
  });
});
