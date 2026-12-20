import { describe, expect, it } from 'vitest';
import { ENTITIES } from '../../../entities/registry';
import { TAMANIO_PAGINA_API } from '../../../api/generated/entities';
import { TAMANIOS_PAGINA, leerEstadoListado, tamaniosPagina } from './estado-listado';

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
    // 50 y 100 no se ofrecen: la API devuelve a lo sumo 25 (x-simaveh-tamanio-pagina).
    expect(leer('tam=50').tam).toBe('25');
    expect(leer('pagina=abc').pagina).toBe(1);
    expect(leer('pagina=2.7').pagina).toBe(2);
  });
});

describe('filas por página', () => {
  it('el contrato publica el máximo de la API y se ofrecen 10 y 25', () => {
    expect(TAMANIO_PAGINA_API).toBe(25);
    expect(TAMANIOS_PAGINA).toEqual(['10', '25']);
  });

  it('se ofrecen solo las opciones que entran en una respuesta de la API', () => {
    expect(tamaniosPagina(100)).toEqual(['10', '25', '50', '100']);
    expect(tamaniosPagina(30)).toEqual(['10', '25']);
    // Con un máximo menor que todas las opciones, ese máximo.
    expect(tamaniosPagina(5)).toEqual(['5']);
  });
});
