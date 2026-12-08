import axios, { type AxiosError, type AxiosRequestConfig } from 'axios';
import { invalidarSesion, leerSesion } from '../auth/session';

/**
 * Instancia HTTP compartida por todo el cliente generado con orval
 * (es el `mutator` configurado en `orval.config.ts`).
 *
 * En desarrollo `VITE_API_BASE_URL` queda vacio y Vite hace de proxy hacia la API
 * (ver `vite.config.ts`), asi se evitan CORS y el certificado autofirmado.
 */
export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '',
  headers: { Accept: 'application/json' },
  // OData espera las listas separadas por coma: $select=Id,Nombre&$orderby=Nombre desc
  paramsSerializer: { serialize: serializeODataParams },
});

// Token de la sesion en cada pedido.
axiosInstance.interceptors.request.use((config) => {
  const sesion = leerSesion();
  if (sesion) config.headers.Authorization = `Bearer ${sesion.token}`;
  return config;
});

// 401 con token = sesion vencida o invalida (el login responde 401 sin token y lo maneja su pantalla).
// Se cierra la sesion si el token rechazado es el vigente, o si ya no queda ninguno (vencio). Un pedido que salio con
// un token ya reemplazado (ej. justo antes de cambiar la contrasena, que emite uno nuevo) no cierra la sesion nueva.
axiosInstance.interceptors.response.use(undefined, (error: AxiosError) => {
  const enviado = error.config?.headers?.Authorization;
  if (error.response?.status === 401 && enviado) {
    const vigente = leerSesion();
    if (!vigente || enviado === `Bearer ${vigente.token}`) invalidarSesion();
  }
  return Promise.reject(error);
});

/** Serializa los parametros: las listas separadas por coma y sin los vacios (`undefined`, `null`, `''` o lista vacia). */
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

export const httpClient = <T>(config: AxiosRequestConfig, options?: AxiosRequestConfig): Promise<T> =>
  axiosInstance({ ...config, ...options }).then(({ data }) => data);

export type ErrorType<E> = AxiosError<E>;
export type BodyType<B> = B;
