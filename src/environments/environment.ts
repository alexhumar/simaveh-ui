/**
 * Configuracion de desarrollo. La URL base de la API queda vacia: mismo origen, y `ng serve` hace de proxy hacia la
 * API (ver `proxy.conf.mjs`). En el build de produccion se reemplaza por `environment.production.ts`.
 */
export const environment = {
  apiBaseUrl: '',
};
