import { describe, expect, it } from 'vitest';
import { formatearPatente } from './patente';

describe('formatearPatente', () => {
  it('formato Mercosur', () => {
    expect(formatearPatente('AB123CD')).toBe('AB 123 CD');
    expect(formatearPatente('ab 123 cd')).toBe('AB 123 CD');
  });

  it('formato anterior', () => {
    expect(formatearPatente('ABC123')).toBe('ABC 123');
  });

  it('lo que no coincide queda igual', () => {
    expect(formatearPatente('A123BCD')).toBe('A123BCD');
    expect(formatearPatente('')).toBe('');
  });
});
