import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { alInvalidarSesion, guardarSesion, leerSesion } from '../core/auth/session';
import { HttpError, httpClient, serializeODataParams } from './http';

const sesion = (token: string) => ({ token, expiraEn: new Date(Date.now() + 60_000).toISOString() });
const responder = (status: number, cuerpo?: unknown) =>
  new Response(cuerpo === undefined ? null : JSON.stringify(cuerpo), { status });

describe('httpClient', () => {
  const pedir = vi.fn<typeof fetch>();
  const alInvalidar = vi.fn();

  beforeEach(() => {
    localStorage.clear();
    pedir.mockReset();
    alInvalidar.mockReset();
    vi.stubGlobal('fetch', pedir);
    alInvalidarSesion(alInvalidar);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    alInvalidarSesion(undefined);
  });

  it('manda el token, los parametros y el cuerpo en JSON', async () => {
    guardarSesion(sesion('abc'));
    pedir.mockResolvedValue(responder(200, { Id: 1 }));
    const config = { url: '/simaveh/Marcas', method: 'POST', params: { $top: 1 }, data: { Nombre: 'Fiat' } };
    expect(await httpClient(config)).toEqual({ Id: 1 });
    const [url, opciones] = pedir.mock.calls[0]!;
    expect(decodeURIComponent(String(url))).toBe('/simaveh/Marcas?$top=1');
    expect(opciones?.body).toBe('{"Nombre":"Fiat"}');
    expect(new Headers(opciones?.headers).get('Authorization')).toBe('Bearer abc');
  });

  it('una respuesta vacia (204) devuelve null', async () => {
    pedir.mockResolvedValue(responder(204));
    expect(await httpClient({ url: '/x', method: 'DELETE' })).toBeNull();
  });

  it('un error de la API se rechaza con su estado y su cuerpo', async () => {
    pedir.mockResolvedValue(responder(400, { value: ['Falta'] }));
    await expect(httpClient({ url: '/x', method: 'GET' })).rejects.toMatchObject({
      status: 400,
      body: { value: ['Falta'] },
    });
  });

  it('sin respuesta, el estado es 0', async () => {
    pedir.mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(httpClient({ url: '/x', method: 'GET' })).rejects.toMatchObject({ status: 0 });
  });

  it('un pedido cancelado no se convierte en error de la API', async () => {
    const control = new AbortController();
    control.abort();
    pedir.mockRejectedValue(control.signal.reason);
    const pedido = httpClient({ url: '/x', method: 'GET', signal: control.signal });
    await expect(pedido).rejects.not.toBeInstanceOf(HttpError);
  });

  it('un 401 con el token vigente cierra la sesion', async () => {
    guardarSesion(sesion('abc'));
    pedir.mockResolvedValue(responder(401));
    await expect(httpClient({ url: '/x', method: 'GET' })).rejects.toBeInstanceOf(HttpError);
    expect(alInvalidar).toHaveBeenCalledOnce();
    expect(leerSesion()).toBeNull();
  });

  it('un 401 de un token ya reemplazado no cierra la sesion nueva', async () => {
    guardarSesion(sesion('viejo'));
    pedir.mockImplementation(async () => {
      guardarSesion(sesion('nuevo'));
      return responder(401);
    });
    await expect(httpClient({ url: '/x', method: 'GET' })).rejects.toBeInstanceOf(HttpError);
    expect(alInvalidar).not.toHaveBeenCalled();
    expect(leerSesion()?.token).toBe('nuevo');
  });

  it('un 401 sin token (login) no cierra nada', async () => {
    pedir.mockResolvedValue(responder(401));
    await expect(httpClient({ url: '/auth/login', method: 'POST' })).rejects.toBeInstanceOf(HttpError);
    expect(alInvalidar).not.toHaveBeenCalled();
  });
});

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
