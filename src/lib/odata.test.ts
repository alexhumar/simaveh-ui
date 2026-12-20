import { QueryClient } from '@tanstack/vue-query';
import { describe, expect, it } from 'vitest';
import { HttpError } from '../api/http';
import { containsFilter, getApiErrorMessages, invalidateEntitySet, odataString } from './odata';

const errorHttp = (status: number, body: unknown = null, mensaje = '') => new HttpError(status, body, mensaje);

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

  it('otro error HTTP usa su mensaje', () => {
    expect(getApiErrorMessages(errorHttp(502, null, 'La API respondió 502'))).toEqual(['La API respondió 502']);
  });

  it('sin respuesta de la API', () => {
    expect(getApiErrorMessages(errorHttp(0))).toEqual(['No se pudo conectar con la API.']);
  });

  it('errores que no son HTTP', () => {
    expect(getApiErrorMessages(new Error('Algo'))).toEqual(['Algo']);
    expect(getApiErrorMessages('raro')).toEqual(['Error inesperado.']);
  });
});

describe('invalidateEntitySet', () => {
  it('invalida lista, detalle y navegaciones del set, y nada mas', async () => {
    const queryClient = new QueryClient();
    const propias = [
      ['simaveh', 'Marcas', { $top: 25 }],
      ['simaveh', 'Marcas(', 1, ')'],
      ['simaveh', 'Marcas(', 1, ')', 'Categorias', { $top: 10 }],
    ];
    const ajenas = [
      ['simaveh', 'MarcasOtras'],
      ['simaveh', "Monedas('", 'ARS', "')"],
      ['auth', 'cuentas'],
    ];
    for (const key of [...propias, ...ajenas]) queryClient.setQueryData(key, {});
    await invalidateEntitySet(queryClient, 'Marcas');
    expect(propias.map((k) => queryClient.getQueryState(k)?.isInvalidated)).toEqual([true, true, true]);
    expect(ajenas.map((k) => queryClient.getQueryState(k)?.isInvalidated)).toEqual([false, false, false]);
  });
});
