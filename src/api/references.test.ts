import type { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { enlacesCuerpo } from './references';

/** HttpClient falso: el documento de servicio informa la raiz de la API. */
function httpConRaiz(context: string) {
  const request = vi.fn(() => of({ '@odata.context': context }));
  return { http: { request } as unknown as HttpClient, request };
}

describe('enlacesCuerpo', () => {
  it('arma un Nav@odata.bind por relacion con la URL absoluta de la API', async () => {
    const { http } = httpConRaiz('https://api.ejemplo/simaveh/$metadata');

    await expect(
      enlacesCuerpo(http, [
        { navigation: 'Pais', targetUrl: 'Paises(1)' },
        { navigation: 'MonedaOrigen', targetUrl: "Monedas('USD')" },
      ]),
    ).resolves.toEqual({
      'Pais@odata.bind': 'https://api.ejemplo/simaveh/Paises(1)',
      'MonedaOrigen@odata.bind': "https://api.ejemplo/simaveh/Monedas('USD')",
    });
  });

  it('sin relaciones no agrega nada ni consulta la raiz', async () => {
    const { http, request } = httpConRaiz('https://otra/simaveh/$metadata');

    await expect(enlacesCuerpo(http, [])).resolves.toEqual({});
    expect(request).not.toHaveBeenCalled();
  });
});
