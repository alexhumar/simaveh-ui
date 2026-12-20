import { computed, toValue, type MaybeRefOrGetter } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { EntitySet } from '../../../api/generated/entities';
import { defaultSortOf, entityPath, type EntityDefinition } from '../../../entities/registry';

/** Hasta 25: la API devuelve a lo sumo 25 elementos por respuesta (ver specs/decisiones.md). */
export const TAMANIOS_PAGINA = ['10', '25'];
const TAMANIO_POR_DEFECTO = '25';

export interface OrdenListado {
  field: string;
  desc: boolean;
}

/** `history.state` de la navegacion del listado al detalle: la query string del listado, para que "Volver" la restaure. */
type DesdeListado = {
  listado: string;
};

export const estadoDesdeListado = (search: string): DesdeListado => ({ listado: search });

/** Ruta del listado: con su busqueda, pagina y orden si se llego desde ahi; si no, el listado sin filtros. */
export function rutaListado(set: EntitySet, state: unknown): string {
  const listado = (state as Partial<DesdeListado> | null)?.listado;
  return `${entityPath(set)}${typeof listado === 'string' ? listado : ''}`;
}

/**
 * Lee el estado del listado de la query string. Los valores invalidos (editados a mano) pasan a los por defecto:
 * pagina 1, 25 filas y el orden inicial de la entidad.
 */
export function leerEstadoListado(params: URLSearchParams, definition: EntityDefinition) {
  const busqueda = params.get('q') ?? '';
  const pagina = Math.max(1, Math.trunc(Number(params.get('pagina'))) || 1);
  const tamUrl = params.get('tam') ?? '';
  const tam = TAMANIOS_PAGINA.includes(tamUrl) ? tamUrl : TAMANIO_POR_DEFECTO;

  // Solo se acepta ordenar por un campo de la entidad (evita un $orderby invalido si la URL se edita a mano).
  const ordenUrl = params.get('orden') ?? '';
  const campoUrl = ordenUrl.replace(/^-/, '');
  const orden: OrdenListado = definition.fields.some((f) => f.name === campoUrl)
    ? { field: campoUrl, desc: ordenUrl.startsWith('-') }
    : { field: defaultSortOf(definition), desc: false };

  return { busqueda, pagina, tam, orden };
}

/**
 * Si la pagina pedida ya no existe (una URL vieja, o se borro el ultimo registro de la ultima pagina), la ultima
 * pagina con datos; si existe, o no hay registros, undefined.
 */
export function paginaFueraDeRango(total: number, tam: number, pagina: number): number | undefined {
  const ultima = Math.max(1, Math.ceil(total / tam));
  return total > 0 && pagina > ultima ? ultima : undefined;
}

/**
 * Estado de un listado guardado en la URL: `?q=texto&pagina=2&tam=10&orden=-Nombre`.
 * Asi se conserva al volver del detalle y funciona con atras/adelante del navegador.
 * Cambiar busqueda, filas u orden vuelve a la pagina 1.
 */
export function useEstadoListado(definition: MaybeRefOrGetter<EntityDefinition>) {
  const route = useRoute();
  const router = useRouter();
  const query = computed(() => {
    const search = new URLSearchParams();
    for (const [clave, valor] of Object.entries(route.query))
      search.set(clave, (Array.isArray(valor) ? valor[0] : valor) ?? '');
    return search;
  });
  const estado = computed(() => leerEstadoListado(query.value, toValue(definition)));

  const actualizar = (cambios: Record<string, string | null>, reemplazar = false) => {
    const siguiente: Record<string, string> = Object.fromEntries(query.value);
    if (!('pagina' in cambios)) delete siguiente.pagina;
    for (const [clave, valor] of Object.entries(cambios)) {
      if (valor) siguiente[clave] = valor;
      else delete siguiente[clave];
    }
    void router[reemplazar ? 'replace' : 'push']({ query: siguiente });
  };

  return {
    estado,
    /** Query string actual (`?q=...`), para que el detalle sepa volver al listado como se dejo. */
    search: computed(() => {
      const texto = query.value.toString();
      return texto ? `?${texto}` : '';
    }),
    /** Mientras se escribe se reemplaza la entrada del historial (no una por tecla). */
    setBusqueda: (texto: string) => actualizar({ q: texto }, true),
    setPagina: (p: number, reemplazar = false) => actualizar({ pagina: p > 1 ? String(p) : null }, reemplazar),
    setTam: (t: string) => actualizar({ tam: t === TAMANIO_POR_DEFECTO ? null : t }),
    alternarOrden: (campo: string) => {
      const { orden } = estado.value;
      const desc = orden.field === campo ? !orden.desc : false;
      actualizar({ orden: `${desc ? '-' : ''}${campo}` });
    },
  };
}
