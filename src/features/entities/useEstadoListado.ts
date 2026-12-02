import { useSearchParams } from 'react-router-dom';
import { defaultSortOf, type EntityDefinition } from '../../entities/registry';

export const TAMANIOS_PAGINA = ['10', '25', '50', '100'];
const TAMANIO_POR_DEFECTO = '25';

export interface OrdenListado {
  field: string;
  desc: boolean;
}

/**
 * Estado de un listado guardado en la URL: `?q=texto&pagina=2&tam=50&orden=-Nombre`.
 * Asi se conserva al volver del detalle y funciona con atras/adelante del navegador.
 * Cambiar busqueda, filas u orden vuelve a la pagina 1.
 */
export function useEstadoListado(definition: EntityDefinition) {
  const [params, setParams] = useSearchParams();

  const busqueda = params.get('q') ?? '';
  const pagina = Math.max(1, Math.trunc(Number(params.get('pagina'))) || 1);
  const tam = TAMANIOS_PAGINA.includes(params.get('tam') ?? '') ? params.get('tam')! : TAMANIO_POR_DEFECTO;

  // Solo se acepta ordenar por un campo de la entidad (evita un $orderby invalido si la URL se edita a mano).
  const ordenUrl = params.get('orden') ?? '';
  const campoUrl = ordenUrl.replace(/^-/, '');
  const orden: OrdenListado = definition.fields.some((f) => f.name === campoUrl)
    ? { field: campoUrl, desc: ordenUrl.startsWith('-') }
    : { field: defaultSortOf(definition), desc: false };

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
    setPagina: (p: number) => actualizar({ pagina: p > 1 ? String(p) : null }),
    setTam: (t: string) => actualizar({ tam: t === TAMANIO_POR_DEFECTO ? null : t }),
    alternarOrden: (campo: string) => {
      const desc = orden.field === campo ? !orden.desc : false;
      actualizar({ orden: `${desc ? '-' : ''}${campo}` });
    },
  };
}
