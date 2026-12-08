import { useSearchParams, type Location } from 'react-router-dom';
import type { EntitySet } from '../../api/generated/entities';
import { defaultSortOf, entityPath, type EntityDefinition } from '../../entities/registry';

export const TAMANIOS_PAGINA = ['10', '25', '50', '100'];
const TAMANIO_POR_DEFECTO = '25';

interface OrdenListado {
  field: string;
  desc: boolean;
}

/** `state` de la navegacion del listado al detalle: la query string del listado, para que "Volver" la restaure. */
interface DesdeListado {
  listado: string;
}

export const estadoDesdeListado = (search: string): DesdeListado => ({ listado: search });

/** Ruta del listado: con su busqueda, pagina y orden si se llego desde ahi; si no, el listado sin filtros. */
export function rutaListado(set: EntitySet, location: Location): string {
  const listado = (location.state as Partial<DesdeListado> | null)?.listado;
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
 * Estado de un listado guardado en la URL: `?q=texto&pagina=2&tam=50&orden=-Nombre`.
 * Asi se conserva al volver del detalle y funciona con atras/adelante del navegador.
 * Cambiar busqueda, filas u orden vuelve a la pagina 1.
 */
export function useEstadoListado(definition: EntityDefinition) {
  const [params, setParams] = useSearchParams();
  const { busqueda, pagina, tam, orden } = leerEstadoListado(params, definition);

  const actualizar = (cambios: Record<string, string | null>, reemplazar = false) => {
    setParams(
      (actuales) => {
        const siguientes = new URLSearchParams(actuales);
        for (const [clave, valor] of Object.entries(cambios)) {
          if (valor === null || valor === '') siguientes.delete(clave);
          else siguientes.set(clave, valor);
        }
        if (!('pagina' in cambios)) siguientes.delete('pagina');
        return siguientes;
      },
      { replace: reemplazar },
    );
  };

  return {
    busqueda,
    pagina,
    tam,
    orden,
    /** Mientras se escribe se reemplaza la entrada del historial (no una por tecla). */
    setBusqueda: (texto: string) => actualizar({ q: texto }, true),
    setPagina: (p: number, reemplazar = false) => actualizar({ pagina: p > 1 ? String(p) : null }, reemplazar),
    setTam: (t: string) => actualizar({ tam: t === TAMANIO_POR_DEFECTO ? null : t }),
    alternarOrden: (campo: string) => {
      const desc = orden.field === campo ? !orden.desc : false;
      actualizar({ orden: `${desc ? '-' : ''}${campo}` });
    },
  };
}
