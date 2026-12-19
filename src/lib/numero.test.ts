import { describe, expect, it } from 'vitest';
import { formatearNumero, limpiarNumero, parsearNumero } from './numero';

describe('numeros en formato argentino', () => {
  it('lee puntos de miles y coma decimal', () => {
    expect(parsearNumero('1.234,5')).toBe(1234.5);
    expect(parsearNumero('1.234')).toBe(1234);
    expect(parsearNumero('-12')).toBe(-12);
  });

  it('vacio o incompleto es null', () => {
    for (const texto of ['', '-', ',']) expect(parsearNumero(texto)).toBeNull();
  });

  it('da formato y vuelve al mismo valor', () => {
    expect(formatearNumero(1234567.89)).toBe('1.234.567,89');
    expect(formatearNumero(2020, true)).toBe('2020');
    expect(formatearNumero(null)).toBe('');
    expect(parsearNumero(formatearNumero(0.0001))).toBe(0.0001);
  });

  it('descarta lo que no forma un numero', () => {
    expect(limpiarNumero('$ 1.2a34,5', false)).toBe('1.234,5');
    expect(limpiarNumero('1,2,3', false)).toBe('12,3');
    expect(limpiarNumero('12,5', true)).toBe('125');
    expect(limpiarNumero('-1-2', true)).toBe('-12');
  });
});
