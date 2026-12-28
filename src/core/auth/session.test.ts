import { afterEach, describe, expect, it } from 'vitest';
import { accesoVigente, guardarSesion, leerSesion, sesionDe } from './session';

const CLAVE = 'simaveh.sesion';
const ahora = Date.parse('2026-12-27T12:00:00Z');
const iso = (minutos: number) => new Date(ahora + minutos * 60_000).toISOString();

afterEach(() => localStorage.clear());

describe('leerSesion', () => {
  it('con el token de acceso vencido pero el de refresco vigente, la sesion sigue', () => {
    const sesion = { token: 'a', expiraEn: iso(-5), tokenRefresco: 'r', tokenRefrescoExpiraEn: iso(60), cuentaId: 1 };
    guardarSesion(sesion);

    expect(leerSesion(ahora)).toEqual(sesion);
  });

  it('con el token de refresco vencido, la sesion termino y se borra', () => {
    guardarSesion({ token: 'a', expiraEn: iso(30), tokenRefresco: 'r', tokenRefrescoExpiraEn: iso(-1), cuentaId: 1 });

    expect(leerSesion(ahora)).toBeNull();
    expect(localStorage.getItem(CLAVE)).toBeNull();
  });

  it('una sesion de una version anterior (sin token de refresco) no vale', () => {
    localStorage.setItem(CLAVE, JSON.stringify({ token: 'a', expiraEn: iso(30) }));

    expect(leerSesion(ahora)).toBeNull();
    expect(localStorage.getItem(CLAVE)).toBeNull();
  });

  it('un valor ilegible no vale', () => {
    localStorage.setItem(CLAVE, '{no es json');

    expect(leerSesion(ahora)).toBeNull();
  });
});

describe('accesoVigente', () => {
  it('se renueva un poco antes del vencimiento', () => {
    const sesion = { token: 'a', expiraEn: iso(1), tokenRefresco: 'r', tokenRefrescoExpiraEn: iso(60), cuentaId: 1 };

    expect(accesoVigente(sesion, ahora)).toBe(true);
    expect(accesoVigente(sesion, ahora + 40_000)).toBe(false);
  });
});

describe('sesionDe', () => {
  it('guarda los dos tokens y la cuenta', () => {
    expect(
      sesionDe({
        token: 'a',
        expiraEn: iso(30),
        tokenRefresco: 'r',
        tokenRefrescoExpiraEn: iso(60),
        cuenta: { id: 7, usuario: 'ana', roles: [], bloqueada: false, debeCambiarPassword: false },
      }),
    ).toEqual({ token: 'a', expiraEn: iso(30), tokenRefresco: 'r', tokenRefrescoExpiraEn: iso(60), cuentaId: 7 });
  });
});
