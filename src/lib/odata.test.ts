import { HttpErrorResponse } from '@angular/common/http';
import { describe, expect, it } from 'vitest';
import { containsFilter, getApiErrorMessages, odataString } from './odata';

/** HttpErrorResponse con la respuesta dada, como lo rechaza el HttpClient. */
function errorHttp(status: number, error: unknown = null, statusText = '') {
  return new HttpErrorResponse({ status, error, statusText, url: '/simaveh/Marcas' });
}

describe('literales y filtros', () => {
  it('escapa comillas simples', () => {
    expect(odataString("O'Higgins")).toBe("'O''Higgins'");
  });

  it('contains sin distinguir mayusculas, o undefined sin texto', () => {
    expect(containsFilter('Nombre', '  Peu ')).toBe("contains(tolower(Nombre),'peu')");
    expect(containsFilter('Nombre', '  ')).toBeUndefined();
  });
});

describe('getApiErrorMessages', () => {
  it('400 con string[] (lo que responde la API y declara el contrato)', () => {
    expect(getApiErrorMessages(errorHttp(400, ['A', 'B']))).toEqual(['A', 'B']);
    expect(getApiErrorMessages(errorHttp(409, ['En uso']))).toEqual(['En uso']);
  });

  it('400 con { value: string[] } (API anterior a la 0.16.0)', () => {
    expect(getApiErrorMessages(errorHttp(400, { '@odata.context': 'x', value: ['A', 'B'] }))).toEqual(['A', 'B']);
  });

  it('error OData (API anterior a la 0.16.0)', () => {
    expect(getApiErrorMessages(errorHttp(500, { error: { message: 'Falla' } }))).toEqual(['Falla']);
  });

  it('401, 403 y 404 sin cuerpo', () => {
    expect(getApiErrorMessages(errorHttp(401))[0]).toMatch(/sesión venció/);
    expect(getApiErrorMessages(errorHttp(403))[0]).toMatch(/permiso/);
    expect(getApiErrorMessages(errorHttp(404))).toEqual(['El registro no existe.']);
  });

  it('otro error HTTP usa el mensaje del HttpClient', () => {
    expect(getApiErrorMessages(errorHttp(502, null, 'Bad Gateway'))).toEqual([
      'Http failure response for /simaveh/Marcas: 502 Bad Gateway',
    ]);
  });

  it('sin respuesta de la API', () => {
    expect(getApiErrorMessages(errorHttp(0))).toEqual(['No se pudo conectar con la API.']);
  });

  it('errores que no son HTTP', () => {
    expect(getApiErrorMessages(new Error('Algo'))).toEqual(['Algo']);
    expect(getApiErrorMessages('raro')).toEqual(['Error inesperado.']);
  });
});
