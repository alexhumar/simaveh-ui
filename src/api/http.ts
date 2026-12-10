import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject } from '@angular/core';
import { firstValueFrom, fromEvent, takeUntil } from 'rxjs';
import { environment } from '../environments/environment';

/**
 * Configuracion de un pedido, tal como la arma el cliente generado con orval (`mutator` de `orval.config.ts`).
 * El cuerpo viaja en `data`.
 */
export interface RequestConfig {
  url: string;
  method: string;
  params?: Record<string, unknown>;
  data?: unknown;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

/**
 * Mutator del cliente generado: hace el pedido con el `HttpClient` de Angular y devuelve una promesa con el cuerpo
 * de la respuesta (TanStack Query trabaja con promesas).
 *
 * Los hooks generados (`injectListMarca`, ...) inyectan el `HttpClient` y lo pasan como segundo argumento, igual que
 * los genericos de `features/entities/data/entity-queries.ts`. Sin el, se toma del contexto de inyeccion.
 *
 * El token y el manejo del 401 los agrega `authInterceptor` (`src/core/auth/auth.interceptor.ts`).
 * En desarrollo `apiBaseUrl` queda vacio y `ng serve` hace de proxy hacia la API (ver `proxy.conf.mjs`).
 */
export function httpClient<T>(config: RequestConfig, http?: HttpClient): Promise<T> {
  const cliente = http ?? inject(HttpClient);
  const query = config.params ? serializeODataParams(config.params) : '';
  const url = `${environment.apiBaseUrl}${config.url}${query ? `?${query}` : ''}`;
  let pedido = cliente.request<T>(config.method, url, {
    body: config.data,
    headers: new HttpHeaders({ Accept: 'application/json', ...config.headers }),
    observe: 'body',
    responseType: 'json',
  });
  // Cancelacion (TanStack Query aborta los pedidos que ya no hacen falta): desuscribirse cancela el pedido.
  if (config.signal) pedido = pedido.pipe(takeUntil(fromEvent(config.signal, 'abort')));
  return firstValueFrom(pedido, { defaultValue: undefined as T });
}

/**
 * Serializa los parametros: las listas separadas por coma (OData espera `$select=Id,Nombre&$orderby=Nombre desc`)
 * y sin los vacios (`undefined`, `null`, `''` o lista vacia). La query string se arma con `URLSearchParams` y se
 * agrega a la URL tal cual: `HttpParams` deja el `+` sin codificar y la API lo leeria como un espacio.
 */
export function serializeODataParams(params: Record<string, unknown>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue;
    if (Array.isArray(value)) {
      if (value.length) search.append(key, value.join(','));
    } else {
      search.append(key, String(value));
    }
  }
  return search.toString();
}
