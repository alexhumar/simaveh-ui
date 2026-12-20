/** Login recordando a donde se queria ir (`/login?volver=...`), salvo desde el inicio. */
export const rutaLogin = (volver: string) =>
  volver === '/' ? '/login' : `/login?volver=${encodeURIComponent(volver)}`;

/** Solo se aceptan destinos internos (evita redirecciones a otros sitios). */
export const destinoSeguro = (volver: unknown): string =>
  typeof volver === 'string' && volver.startsWith('/') && !volver.startsWith('//') ? volver : '/';
