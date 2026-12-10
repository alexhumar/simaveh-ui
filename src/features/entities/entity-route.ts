import { entityBySlug, parseKey } from '../../entities/registry';

/** Definicion del entity set y clave segun la URL (`/:slug/:id`); los parametros llegan como inputs de la ruta. */
export function entityRoute(slug: string | undefined, id: string | undefined) {
  const definition = entityBySlug(slug);
  const key = definition && id !== undefined ? parseKey(definition, id) : undefined;
  return { definition, key };
}
