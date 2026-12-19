import { describe, expect, it } from 'vitest';
import { isoALocal, localAIso } from './fechas';

/** Mismo instante, sin depender de la zona horaria de quien corre los tests. */
const instante = (iso: string | null) => new Date(iso!).getTime();

describe('fechas del formulario', () => {
  it('vacio en los dos sentidos', () => {
    expect(isoALocal(null)).toBe('');
    expect(isoALocal(undefined)).toBe('');
    expect(localAIso('')).toBeNull();
  });

  it('manda la zona horaria', () => {
    expect(localAIso('2026-11-27T19:00')).toMatch(/^2026-11-27T19:00:00(Z|[+-]\d\d:\d\d)$/);
  });

  it('ida y vuelta conserva el instante, con segundos y milisegundos', () => {
    for (const iso of ['2026-11-27T19:00:00-03:00', '2026-01-10T09:00:15Z', '2026-01-10T09:00:15.25+02:00'])
      expect(instante(localAIso(isoALocal(iso)))).toBe(instante(iso));
  });

  it('muestra segundos solo si los hay', () => {
    expect(isoALocal('2026-11-27T19:00:00Z')).toMatch(/T\d\d:\d\d$/);
    expect(isoALocal('2026-11-27T19:00:15Z')).toMatch(/T\d\d:\d\d:15$/);
  });
});
