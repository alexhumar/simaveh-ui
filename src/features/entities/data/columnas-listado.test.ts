import { describe, expect, it } from 'vitest';
import { ENTITIES } from '../../../entities/registry';
import { columnasDe, consultaListado, encabezadosDe } from './columnas-listado';

const orden = { field: 'Nombre', desc: false };

describe('columnasDe', () => {
  it('pone el Id primero y suma las relaciones simples, sin ordenar por ellas', () => {
    const columnas = columnasDe(ENTITIES.GruposModelo);
    expect(columnas[0]?.name).toBe('Id');
    const marca = columnas.find((c) => c.name === 'Marca');
    expect(marca?.sortable).toBe(false);
    // Las colecciones no son columnas.
    expect(columnasDe(ENTITIES.Marcas).some((c) => c.name === 'Categorias')).toBe(false);
  });

  it('formatea cada celda: la relacion con su texto, o una raya si no hay', () => {
    const marca = columnasDe(ENTITIES.GruposModelo).find((c) => c.name === 'Marca')!;
    expect(marca.render({ Marca: { Id: 1, Nombre: 'Peugeot' } })).toBe('Peugeot');
    expect(marca.render({ Marca: null })).toBe('—');
  });
});

describe('consultaListado', () => {
  it('pagina, ordena, cuenta y busca', () => {
    const marcas = ENTITIES.Marcas;
    const consulta = consultaListado(marcas, columnasDe(marcas), {
      pagina: 3,
      tam: 10,
      orden: { field: 'Nombre', desc: true },
      busqueda: 'peu',
    });
    expect(consulta).toMatchObject({ $top: 10, $skip: 20, $count: true, $orderby: ['Nombre desc'] });
    expect(consulta.$filter).toContain('peu');
    expect(consulta.$expand).toBeUndefined();
  });

  it('expande solo las relaciones simples que son columnas', () => {
    const grupos = ENTITIES.GruposModelo;
    const consulta = consultaListado(grupos, columnasDe(grupos), { pagina: 1, tam: 25, orden, busqueda: '' });
    expect(consulta.$expand).toEqual(['Marca']);
    expect(consulta.$skip).toBe(0);
  });
});

describe('encabezadosDe', () => {
  it('marca el orden solo en las columnas ordenables', () => {
    const encabezados = encabezadosDe(columnasDe(ENTITIES.GruposModelo), { field: 'Nombre', desc: true });
    const ariaSort = (name: string) => encabezados.find((e) => e.name === name)?.ariaSort;
    expect(ariaSort('Nombre')).toBe('descending');
    expect(ariaSort('Id')).toBe('none');
    expect(ariaSort('Marca')).toBeUndefined();
    expect(encabezadosDe(columnasDe(ENTITIES.Marcas), orden).find((e) => e.name === 'Nombre')?.ariaSort).toBe(
      'ascending',
    );
  });
});
