import { describe, expect, it } from 'vitest';
import { ENTITIES } from '../../../entities/registry';
import type { AltaDesdePadre, FieldMeta } from '../../../entities/types';
import {
  REQUERIDO,
  referenciasCambiadas,
  relacionesConValores,
  schemaDeCampo,
  type RelacionFormulario,
} from './campos-formulario';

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

describe('relacionesConValores', () => {
  const grupo = { Id: 1, Nombre: 'Grupo', Marca: { Id: 492, Nombre: 'Peugeot' } };

  it('alta: sin valor y opcional', () => {
    expect(relacionesConValores(ENTITIES.GruposModelo, true)).toEqual([
      { nombre: 'Marca', label: 'Marca', sets: ['Marcas'], inicial: null, requerido: false },
    ]);
  });

  it('edicion: la ya asignada trae su valor y no se puede vaciar', () => {
    const [marca] = relacionesConValores(ENTITIES.GruposModelo, true, undefined, grupo);
    expect(marca).toMatchObject({ inicial: { set: 'Marcas', key: 492, label: 'Peugeot' }, requerido: true });
  });

  it('alta desde el padre: solo ofrece el set del padre y es obligatoria', () => {
    const alta: AltaDesdePadre = {
      navegacionHijo: 'Marca',
      setPadre: 'Marcas',
      navegacionPadre: 'GruposModelo',
      roles: ['Usuario'],
    };
    const [marca] = relacionesConValores(ENTITIES.GruposModelo, false, alta);
    expect(marca).toMatchObject({ sets: ['Marcas'], requerido: true });
  });
});

describe('referenciasCambiadas', () => {
  const relacion = (nombre: string, inicial: RelacionFormulario['inicial'] = null): RelacionFormulario => ({
    nombre,
    label: nombre,
    sets: ['Marcas'],
    inicial,
    requerido: false,
  });
  const peugeot = { set: 'Marcas' as const, key: 492, label: 'Peugeot' };
  const fiat = { set: 'Marcas' as const, key: 7, label: 'Fiat' };

  it('solo las que tienen valor y cambiaron', () => {
    const relaciones = [relacion('Sin'), relacion('Igual', peugeot), relacion('Nueva'), relacion('Cambiada', peugeot)];
    const valores = { Sin: null, Igual: peugeot, Nueva: fiat, Cambiada: fiat };
    expect(referenciasCambiadas(relaciones, valores)).toEqual([
      { navigation: 'Nueva', targetSet: 'Marcas', targetKey: 7 },
      { navigation: 'Cambiada', targetSet: 'Marcas', targetKey: 7 },
    ]);
  });

  it('la del padre no: la deja hecha el alta', () => {
    expect(referenciasCambiadas([relacion('Vehiculo')], { Vehiculo: fiat }, 'Vehiculo')).toEqual([]);
  });
});
