import { refDebounced } from '@vueuse/core';
import { computed, watch } from 'vue';
import { entityPath, keyOf, type EntityDefinition } from '../../../entities/registry';
import { columnasDe, consultaListado, encabezadosDe } from './columnas-listado';
import { useEntityList } from './entity-queries';
import { estadoDesdeListado, paginaFueraDeRango, useEstadoListado } from './estado-listado';

/**
 * Datos del listado de un entity set: el estado de la URL (`useEstadoListado`), la busqueda aplicada con debounce,
 * la pagina pedida a la API y las filas ya formateadas. Si la pagina ya no existe (URL vieja, o se borro el ultimo
 * registro de la ultima), pasa a la ultima sin agregar una entrada al historial.
 */
export function useListadoEntidad(definition: () => EntityDefinition) {
  const estadoListado = useEstadoListado(definition);
  const { estado, search, setPagina } = estadoListado;
  const busquedaAplicada = refDebounced(
    computed(() => estado.value.busqueda),
    300,
  );

  const columnas = computed(() => columnasDe(definition()));
  const encabezados = computed(() => encabezadosDe(columnas.value, estado.value.orden));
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

  /**
   * Filas ya formateadas: el destino del detalle y el texto de cada celda. El detalle recibe el estado del listado
   * (`history.state`), para que "Volver" lo restaure.
   */
  const filas = computed(() => {
    const state = estadoDesdeListado(search.value);
    return (data.value?.value ?? []).map((entity) => ({
      destino: { path: entityPath(definition().set, keyOf(definition(), entity)), state },
      celdas: columnas.value.map((c) => ({ columna: c.name, texto: c.render(entity) })),
    }));
  });
  const total = computed(() => data.value?.['@odata.count'] ?? 0);

  watch(
    () => paginaFueraDeRango(total.value, tam.value, estado.value.pagina),
    (ultima) => ultima && setPagina(ultima, true),
    { immediate: true },
  );

  return { ...estadoListado, columnas, encabezados, tam, filas, total, error, isPending, isFetching };
}
