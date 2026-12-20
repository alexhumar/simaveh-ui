import { invalidarSesion, leerSesion } from '../core/auth/session';

/**
 * Configuracion de un pedido, tal como la arma el cliente generado con orval (`mutator` de `orval.config.ts`).
 * El cuerpo viaja en `data`.
 */
export interface RequestConfig {
  url: string;
  method: string;
  params?: object;
  data?: unknown;
  headers?: HeadersInit;
  signal?: AbortSignal;
}

/** La API respondio con un error, o no respondio (`status` 0). */
export class HttpError extends Error {
  readonly status: number;
  /** Cuerpo de la respuesta: JSON ya interpretado, texto, o null si vino vacio. */
  readonly body: unknown;

  constructor(status: number, body: unknown, message: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.body = body;
  }
}

/**
 * Mutator del cliente generado: hace el pedido con `fetch` y devuelve el cuerpo de la respuesta.
 *
 * Agrega el token de la sesion. Ante un 401 con token (sesion vencida o invalida; el login responde 401 sin token y
 * lo maneja su pantalla), cierra la sesion si el token rechazado es el vigente o si ya no queda ninguno. Un pedido que
 * salio con un token ya reemplazado (ej. justo antes de cambiar la contrasena) no cierra la sesion nueva.
 *
 * En desarrollo `VITE_API_BASE_URL` queda vacio y Vite hace de proxy hacia la API (ver `vite.config.ts`).
 */
export async function httpClient<T>(config: RequestConfig): Promise<T> {
  const query = config.params ? serializeODataParams(config.params) : '';
  const url = `${import.meta.env.VITE_API_BASE_URL ?? ''}${config.url}${query ? `?${query}` : ''}`;
  const token = leerSesion()?.token;

  const headers = new Headers(config.headers);
  headers.set('Accept', 'application/json');
  if (token) headers.set('Authorization', `Bearer ${token}`);
  if (config.data !== undefined) headers.set('Content-Type', 'application/json');

  let respuesta: Response;
  try {
    respuesta = await fetch(url, {
      method: config.method,
      headers,
      body: config.data === undefined ? undefined : JSON.stringify(config.data),
      signal: config.signal,
    });
  } catch (error) {
    // Cancelado por TanStack Query: no es un error de la API.
    if (config.signal?.aborted) throw error;
    throw new HttpError(0, null, `Sin respuesta de ${config.url}`);
  }

  const body = await leerCuerpo(respuesta);
  if (respuesta.ok) return body as T;

  if (respuesta.status === 401 && token) {
    const vigente = leerSesion();
    if (!vigente || vigente.token === token) invalidarSesion();
  }
  const estado = `${respuesta.status} ${respuesta.statusText}`.trim();
  throw new HttpError(respuesta.status, body, `La API respondió ${estado} en ${config.url}`);
}

/** Cuerpo interpretado como JSON; si no lo es, el texto. Vacio (ej. 204): null. */
async function leerCuerpo(respuesta: Response): Promise<unknown> {
  const texto = await respuesta.text();
  if (!texto) return null;
  try {
    return JSON.parse(texto);
  } catch {
    return texto;
  }
}

/**
 * Serializa los parametros: las listas separadas por coma (OData espera `$select=Id,Nombre&$orderby=Nombre desc`)
 * y sin los vacios (`undefined`, `null`, `''` o lista vacia).
 */
export function serializeODataParams(params: object): string {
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

/** Tipos del error y del cuerpo que orval usa en las firmas generadas. */
export type ErrorType<_E> = HttpError;
export type BodyType<B> = B;
