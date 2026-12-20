import { describe, expect, it } from 'vitest';
import type { FieldMeta } from '../../../entities/types';
import { REQUERIDO, schemaDeCampo } from './campos-formulario';

const campo = (meta: Partial<FieldMeta>): FieldMeta => ({ name: 'X', kind: 'string', nullable: false, ...meta });
const mensaje = (meta: Partial<FieldMeta>, valor: unknown) =>
  schemaDeCampo(campo(meta), false).safeParse(valor).error?.issues[0]?.message;

describe('schemaDeCampo', () => {
  it('texto: obligatorio sin contar espacios; opcional vacio es null', () => {
    expect(mensaje({}, '  ')).toBe(REQUERIDO);
    expect(schemaDeCampo(campo({ nullable: true }), false).parse('  ')).toBeNull();
  });

  it('numeros: obligatorio, entero y limites', () => {
    expect(mensaje({ kind: 'integer' }, null)).toBe(REQUERIDO);
    expect(mensaje({ kind: 'integer' }, 1.5)).toBe('Debe ser un número entero.');
    expect(mensaje({ kind: 'decimal', min: 0 }, -1)).toBe('Mínimo 0.');
    expect(mensaje({ kind: 'decimal', nullable: true }, null)).toBeUndefined();
  });

  it('fechas: vacia, a medio cargar y valida', () => {
    expect(mensaje({ kind: 'datetime' }, '')).toBe(REQUERIDO);
    expect(mensaje({ kind: 'datetime', nullable: true }, 'incompleta')).toBe('Valor incompleto o inválido.');
    const schema = schemaDeCampo(campo({ kind: 'datetime', nullable: true }), false);
    expect(schema.parse('')).toBeNull();
    expect(schema.parse('2026-03-01T10:30')).toMatch(/^2026-03-01T10:30:00/);
  });
});
