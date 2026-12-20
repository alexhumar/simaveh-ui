import { describe, expect, it } from 'vitest';
import { ENTITIES } from '../../../entities/registry';
import { consultaSelector, opcionesDe } from './consulta-selector';

describe('consultaSelector', () => {
  it('sin busqueda: las primeras, en orden, solo con la clave y lo que se muestra', () => {
    expect(consultaSelector(ENTITIES.Marcas, '')).toEqual({
      $top: 20,
      $filter: undefined,
      $orderby: ['Nombre'],
      $select: ['Id', 'Nombre'],
    });
  });

  it('con busqueda, la filtra', () => {
    expect(consultaSelector(ENTITIES.Marcas, 'peu').$filter).toContain('peu');
  });
});

describe('opcionesDe', () => {
  const marcas = [
    { Id: 492, Nombre: 'Peugeot' },
    { Id: 7, Nombre: 'Fiat' },
  ];

  it('arma cada opcion con su set, clave y texto', () => {
    expect(opcionesDe(ENTITIES.Marcas, 'Marcas', marcas, [])).toEqual([
      { set: 'Marcas', key: 492, label: 'Peugeot' },
      { set: 'Marcas', key: 7, label: 'Fiat' },
    ]);
  });

  it('saca las excluidas', () => {
    expect(opcionesDe(ENTITIES.Marcas, 'Marcas', marcas, [492]).map((o) => o.key)).toEqual([7]);
  });
});
