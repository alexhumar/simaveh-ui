import { describe, expect, it } from 'vitest';
import { ENTITIES } from '../../../entities/registry';
import { claveDeUrl, urlDeEntidadValida } from './entidad-ruta';

describe('claveDeUrl', () => {
  it('acepta enteros sin signo en las claves numericas', () => {
    expect(claveDeUrl(ENTITIES.Marcas, '7')).toBe(7);
    expect(claveDeUrl(ENTITIES.Marcas, '0')).toBe(0);
  });

  it('rechaza lo que no es un entero en las claves numericas', () => {
    for (const segmento of ['abc', '', '-1', '1.5', '1e3', ' 7'])
      expect(claveDeUrl(ENTITIES.Marcas, segmento)).toBe(undefined);
  });

  it('acepta cualquier texto no vacio en las claves de texto', () => {
    expect(claveDeUrl(ENTITIES.Monedas, 'ARS')).toBe('ARS');
    expect(claveDeUrl(ENTITIES.Monedas, '')).toBe(undefined);
  });
});

describe('urlDeEntidadValida', () => {
  it('acepta listado, alta, detalle y edicion de una entidad', () => {
    expect(urlDeEntidadValida(['marcas'])).toBe(true);
    expect(urlDeEntidadValida(['marcas', 'nueva'])).toBe(true);
    expect(urlDeEntidadValida(['marcas', '7'])).toBe(true);
    expect(urlDeEntidadValida(['marcas', '7', 'editar'])).toBe(true);
    expect(urlDeEntidadValida(['monedas', 'ARS'])).toBe(true);
  });

  it('rechaza un slug que no es una entidad o una clave invalida', () => {
    expect(urlDeEntidadValida(['no-existe'])).toBe(false);
    expect(urlDeEntidadValida([])).toBe(false);
    expect(urlDeEntidadValida(['marcas', 'abc'])).toBe(false);
    expect(urlDeEntidadValida(['marcas', 'abc', 'editar'])).toBe(false);
    expect(urlDeEntidadValida(['marcas', 'nueva', 'editar'])).toBe(false);
    expect(urlDeEntidadValida(['marcas', '7', 'otra'])).toBe(false);
    expect(urlDeEntidadValida(['marcas', '7', 'editar', 'mas'])).toBe(false);
  });
});
