import { describe, expect, it } from 'vitest';
import { destinoSeguro, rutaLogin } from './destinos';

describe('destinos del login', () => {
  it('recuerda la ruta, salvo el inicio', () => {
    expect(rutaLogin('/')).toBe('/login');
    expect(rutaLogin('/marcas?q=fiat')).toBe('/login?volver=%2Fmarcas%3Fq%3Dfiat');
  });

  it('solo vuelve a rutas internas', () => {
    expect(destinoSeguro('/marcas?q=fiat')).toBe('/marcas?q=fiat');
    for (const externo of ['//ejemplo.com', 'https://ejemplo.com', '', null, undefined, ['/a']])
      expect(destinoSeguro(externo)).toBe('/');
  });
});
