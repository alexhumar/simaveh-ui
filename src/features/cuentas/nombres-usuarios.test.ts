import { describe, expect, it } from 'vitest';
import { tandas } from './nombres-usuarios';

describe('tandas', () => {
  it('sin ids no hay tandas', () => {
    expect(tandas([])).toEqual([]);
  });

  it('quita repetidos, ordena y parte en tandas', () => {
    expect(tandas([5, 1, 3, 1, 5, 2], 2)).toEqual([
      [1, 2],
      [3, 5],
    ]);
  });

  it('por defecto, tandas de 25 (el limite de la API)', () => {
    const ids = Array.from({ length: 26 }, (_, i) => i + 1);
    expect(tandas(ids).map((t) => t.length)).toEqual([25, 1]);
  });
});
