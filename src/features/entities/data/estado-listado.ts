import { computed, inject, type Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { TAMANIO_PAGINA_API, type EntitySet } from '../../../api/generated/entities';
import { defaultSortOf, entityPath, type EntityDefinition } from '../../../entities/registry';

/**
 * Filas por pagina: las opciones habituales que entran en una respuesta de la API (`maximo`, del contrato). Una pagina
 * mas grande mostraria solo `maximo` filas y la siguiente salteria registros (ver specs/decisiones.md).
 */
export function tamaniosPagina(maximo: number): string[] {
  const opciones = [10, 25, 50, 100].filter((n) => n <= maximo);
  return (opciones.length > 0 ? opciones : [maximo]).map(String);
}

export const TAMANIOS_PAGINA = tamaniosPagina(TAMANIO_PAGINA_API);
/** 25 si se ofrece; si no, la mayor. */
const TAMANIO_POR_DEFECTO = TAMANIOS_PAGINA.includes('25') ? '25' : TAMANIOS_PAGINA.at(-1)!;

export interface OrdenListado {
  field: string;
  desc: boolean;
}

/** `history.state` de la navegacion del listado al detalle: la query string del listado, para que "Volver" la restaure. */
interface DesdeListado {
  listado: string;
}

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
 * Estado de un listado guardado en la URL: `?q=texto&pagina=2&tam=10&orden=-Nombre`.
 * Asi se conserva al volver del detalle y funciona con atras/adelante del navegador.
 * Cambiar busqueda, filas u orden vuelve a la pagina 1. Requiere un contexto de inyeccion.
 */
export function injectEstadoListado(definition: Signal<EntityDefinition>) {
  const route = inject(ActivatedRoute);
  const router = inject(Router);
  const query = toSignal(
    route.queryParamMap.pipe(
      map((p) => {
        const search = new URLSearchParams();
        for (const clave of p.keys) search.set(clave, p.get(clave) ?? '');
        return search;
      }),
    ),
    { requireSync: true },
  );
  const estado = computed(() => leerEstadoListado(query(), definition()));

  const actualizar = (cambios: Record<string, string | null>, reemplazar = false) => {
    const queryParams: Record<string, string | null> = {};
    for (const [clave, valor] of Object.entries(cambios)) queryParams[clave] = valor === '' ? null : valor;
    if (!('pagina' in cambios)) queryParams['pagina'] = null;
    void router.navigate([], { relativeTo: route, queryParams, queryParamsHandling: 'merge', replaceUrl: reemplazar });
  };

  return {
    estado,
    /** Query string actual (`?q=...`), para que el detalle sepa volver al listado como se dejo. */
    search: computed(() => {
      const texto = query().toString();
      return texto ? `?${texto}` : '';
    }),
    /** Mientras se escribe se reemplaza la entrada del historial (no una por tecla). */
    setBusqueda: (texto: string) => actualizar({ q: texto }, true),
    setPagina: (p: number, reemplazar = false) => actualizar({ pagina: p > 1 ? String(p) : null }, reemplazar),
    setTam: (t: string) => actualizar({ tam: t === TAMANIO_POR_DEFECTO ? null : t }),
    alternarOrden: (campo: string) => {
      const { orden } = estado();
      const desc = orden.field === campo ? !orden.desc : false;
      actualizar({ orden: `${desc ? '-' : ''}${campo}` });
    },
  };
}
