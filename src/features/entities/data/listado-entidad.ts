import { refDebounced } from '@vueuse/core';
import { computed, watch } from 'vue';
import { entityPath, keyOf, type EntityDefinition } from '../../../entities/registry';
import { columnasDe, consultaListado } from './columnas-listado';
import { useEntityList } from './entity-queries';
import { paginaFueraDeRango, useEstadoListado } from './estado-listado';

/**
 * Datos del listado de un entity set: el estado de la URL (`useEstadoListado`), la busqueda aplicada con debounce,
 * la pagina pedida a la API y las filas ya formateadas. Si la pagina ya no existe (URL vieja, o se borro el ultimo
 * registro de la ultima), pasa a la ultima sin agregar una entrada al historial.
 */
export function useListadoEntidad(definition: () => EntityDefinition) {
  const estadoListado = useEstadoListado(definition);
  const { estado, setPagina } = estadoListado;
  const busquedaAplicada = refDebounced(
    computed(() => estado.value.busqueda),
    300,
  );

  const columnas = computed(() => columnasDe(definition()));
  const tam = computed(() => Number(estado.value.tam));

  const { data, error, isPending, isFetching } = useEntityList(
    () => definition().set,
    () =>
      consultaListado(definition(), columnas.value, {
        pagina: estado.value.pagina,
        tam: tam.value,
        orden: estado.value.orden,
        busqueda: busquedaAplicada.value,
      }),
  );

  /** Filas ya formateadas: el link al detalle y el texto de cada celda. */
  const filas = computed(() =>
    (data.value?.value ?? []).map((entity) => ({
      ruta: entityPath(definition().set, keyOf(definition(), entity)),
      celdas: columnas.value.map((c) => c.render(entity)),
    })),
  );
  const total = computed(() => data.value?.['@odata.count'] ?? 0);

  watch(
    () => paginaFueraDeRango(total.value, tam.value, estado.value.pagina),
    (ultima) => ultima && setPagina(ultima, true),
    { immediate: true },
  );

  return { ...estadoListado, columnas, tam, filas, total, error, isPending, isFetching };
}
