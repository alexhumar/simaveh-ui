import { describe, expect, it } from 'vitest';
import { PUNTOS, itemsPaginacion } from './paginacion';

describe('itemsPaginacion', () => {
  it('pocas paginas: todas', () => {
    expect(itemsPaginacion(1, 1)).toEqual([1]);
    expect(itemsPaginacion(7, 4)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('cerca del principio: puntos a la derecha', () => {
    expect(itemsPaginacion(20, 2)).toEqual([1, 2, 3, 4, 5, PUNTOS, 20]);
  });

  it('cerca del final: puntos a la izquierda', () => {
    expect(itemsPaginacion(20, 19)).toEqual([1, PUNTOS, 16, 17, 18, 19, 20]);
  });

  it('en el medio: puntos a los dos lados', () => {
    expect(itemsPaginacion(20, 10)).toEqual([1, PUNTOS, 9, 10, 11, PUNTOS, 20]);
  });
});
