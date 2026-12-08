import { AxiosError, AxiosHeaders, type AxiosResponse } from 'axios';
import { describe, expect, it } from 'vitest';
import { containsFilter, getApiErrorMessages, odataString } from './odata';

/** AxiosError con la respuesta dada, como lo rechaza la instancia HTTP. */
function errorHttp(status: number, data: unknown = undefined, message = `Request failed with status code ${status}`) {
  const config = { headers: new AxiosHeaders() };
  const response = { status, data, statusText: '', headers: {}, config } as AxiosResponse;
  return new AxiosError(message, String(status), config, undefined, response);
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
  it('400 de validacion con { value: string[] } (lo que responde la API)', () => {
    expect(getApiErrorMessages(errorHttp(400, { '@odata.context': 'x', value: ['A', 'B'] }))).toEqual(['A', 'B']);
  });

  it('400 con string[] (lo que declara el contrato)', () => {
    expect(getApiErrorMessages(errorHttp(400, ['Solo uno']))).toEqual(['Solo uno']);
  });

  it('error OData', () => {
    expect(getApiErrorMessages(errorHttp(500, { error: { message: 'Falla' } }))).toEqual(['Falla']);
  });

  it('401, 403 y 404 sin cuerpo', () => {
    expect(getApiErrorMessages(errorHttp(401))[0]).toMatch(/sesión venció/);
    expect(getApiErrorMessages(errorHttp(403))[0]).toMatch(/permiso/);
    expect(getApiErrorMessages(errorHttp(404))).toEqual(['El registro no existe.']);
  });

  it('otro error HTTP usa el mensaje de axios', () => {
    expect(getApiErrorMessages(errorHttp(502, undefined, 'Bad gateway'))).toEqual(['Bad gateway']);
  });

  it('errores que no son de axios', () => {
    expect(getApiErrorMessages(new Error('Algo'))).toEqual(['Algo']);
    expect(getApiErrorMessages('raro')).toEqual(['Error inesperado.']);
  });
});
