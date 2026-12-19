import { describe, expect, it } from 'vitest';
import { ENTITIES } from '../../../entities/registry';
import { leerEstadoListado } from './estado-listado';

const leer = (query: string) => leerEstadoListado(new URLSearchParams(query), ENTITIES.Marcas);

describe('leerEstadoListado', () => {
  it('sin parametros usa los valores por defecto', () => {
    expect(leer('')).toEqual({ busqueda: '', pagina: 1, tam: '25', orden: { field: 'Nombre', desc: false } });
  });

  it('lee busqueda, pagina, filas y orden descendente', () => {
    expect(leer('q=peu&pagina=3&tam=10&orden=-Id')).toEqual({
      busqueda: 'peu',
      pagina: 3,
      tam: '10',
      orden: { field: 'Id', desc: true },
    });
  });

  it('reemplaza valores invalidos editados a mano', () => {
    const estado = leer('pagina=-2&tam=33&orden=NoExiste');
    expect(estado.pagina).toBe(1);
    expect(estado.tam).toBe('25');
    expect(estado.orden).toEqual({ field: 'Nombre', desc: false });
    // 50 y 100 ya no se ofrecen (la API devuelve a lo sumo 25).
    expect(leer('tam=50').tam).toBe('25');
    expect(leer('pagina=abc').pagina).toBe(1);
    expect(leer('pagina=2.7').pagina).toBe(2);
  });
});
