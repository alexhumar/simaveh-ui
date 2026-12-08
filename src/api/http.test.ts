import { describe, expect, it } from 'vitest';
import { serializeODataParams } from './http';

describe('serializeODataParams', () => {
  it('separa las listas por coma', () => {
    expect(decodeURIComponent(serializeODataParams({ $select: ['Id', 'Nombre'], $orderby: ['Nombre desc'] }))).toBe(
      '$select=Id,Nombre&$orderby=Nombre+desc',
    );
  });

  it('omite undefined, null, texto vacio y listas vacias', () => {
    expect(serializeODataParams({ $filter: undefined, $top: null, q: '', $expand: [] })).toBe('');
  });

  it('convierte numeros y booleanos a texto', () => {
    expect(decodeURIComponent(serializeODataParams({ $top: 0, $count: true }))).toBe('$top=0&$count=true');
  });
});
