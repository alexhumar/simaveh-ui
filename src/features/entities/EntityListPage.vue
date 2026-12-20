<script setup lang="ts">
import IconArrowDown from '@tabler/icons-vue/icons/IconArrowDown';
import IconArrowUp from '@tabler/icons-vue/icons/IconArrowUp';
import IconPlus from '@tabler/icons-vue/icons/IconPlus';
import IconSearch from '@tabler/icons-vue/icons/IconSearch';
import { refDebounced } from '@vueuse/core';
import { computed, watch } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { useAuth } from '../../core/auth/auth';
import {
  displayEntity,
  entityPath,
  fieldLabel,
  formatValue,
  keyOf,
  searchFieldsOf,
  searchFilter,
  textoNuevo,
  type EntityDefinition,
} from '../../entities/registry';
import type { EntityRecord } from '../../entities/types';
import Boton from '../../shared/ui/Boton.vue';
import Encabezado from '../../shared/ui/Encabezado.vue';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import IndicadorCarga from '../../shared/ui/IndicadorCarga.vue';
import Paginador from '../../shared/ui/Paginador.vue';
import { useEntityList } from './data/entity-queries';
import { TAMANIOS_PAGINA, estadoDesdeListado, useEstadoListado } from './data/estado-listado';

/**
 * Listado de un entity set: busqueda, orden por columna y paginacion, con el estado en la URL
 * (ver `useEstadoListado`). El texto de la busqueda se aplica con debounce.
 */
const props = defineProps<{ definition: EntityDefinition }>();

interface Columna {
  name: string;
  label: string;
  sortable: boolean;
  render: (entity: EntityRecord) => string;
}

function columnasDe(definition: EntityDefinition): Columna[] {
  const campos: Columna[] = definition.fields.map((f) => ({
    name: f.name,
    label: fieldLabel(f.name),
    sortable: true,
    render: (e) => formatValue(e[f.name], f),
  }));
  const relaciones: Columna[] = definition.navigations
    .filter((n) => !n.collection)
    .map((n) => ({
      name: n.name,
      label: fieldLabel(n.name),
      sortable: false,
      render: (e) => displayEntity(e[n.name] as EntityRecord | null, n.targetType),
    }));
  // Id primero, luego campos y relaciones simples.
  const todas = [...campos, ...relaciones].sort((a, b) => Number(b.name === 'Id') - Number(a.name === 'Id'));
  if (!definition.listColumns) return todas;
  return definition.listColumns.map((name) => todas.find((c) => c.name === name)).filter((c): c is Columna => !!c);
}

const router = useRouter();
const { permisos } = useAuth();
const { estado, search, setBusqueda, setPagina, setTam, alternarOrden } = useEstadoListado(() => props.definition);
const busquedaAplicada = refDebounced(
  computed(() => estado.value.busqueda),
  300,
);

const columnas = computed(() => columnasDe(props.definition));
const tam = computed(() => Number(estado.value.tam));

const { data, error, isPending, isFetching } = useEntityList(
  () => props.definition.set,
  () => {
    const { pagina, orden } = estado.value;
    const expand = props.definition.navigations.filter(
      (n) => !n.collection && columnas.value.some((c) => c.name === n.name),
    );
    return {
      $top: tam.value,
      $skip: (pagina - 1) * tam.value,
      $count: true,
      $filter: searchFilter(props.definition, busquedaAplicada.value),
      $orderby: [`${orden.field}${orden.desc ? ' desc' : ''}`],
      $expand: expand.length ? expand.map((n) => n.name) : undefined,
    };
  },
);

/** Filas ya formateadas: el link al detalle y el texto de cada celda. */
const filas = computed(() =>
  (data.value?.value ?? []).map((entity) => ({
    ruta: entityPath(props.definition.set, keyOf(props.definition, entity)),
    celdas: columnas.value.map((c) => c.render(entity)),
  })),
);
const total = computed(() => data.value?.['@odata.count'] ?? 0);

const hayCamposDeTexto = computed(() => searchFieldsOf(props.definition).length > 0);
const puedeBuscar = computed(() => hayCamposDeTexto.value || props.definition.key.kind === 'number');
const puedeCrear = computed(() => permisos.value.puedeCrear(props.definition.set));
const rutaNueva = computed(() => `${entityPath(props.definition.set)}/nueva`);
const nuevo = computed(() => textoNuevo(props.definition));

/** El detalle recibe el estado del listado, para que "Volver" lo restaure. */
const alDetalle = (path: string) => ({ path, state: estadoDesdeListado(search.value) });

const ordenDe = (c: Columna) => {
  if (!c.sortable) return undefined;
  if (estado.value.orden.field !== c.name) return 'none';
  return estado.value.orden.desc ? 'descending' : 'ascending';
};

// Pagina que ya no existe (URL vieja, o se borro el ultimo registro de la ultima): pasar a la ultima.
watch(
  () => {
    const ultima = Math.max(1, Math.ceil(total.value / tam.value));
    return total.value > 0 && estado.value.pagina > ultima ? ultima : undefined;
  },
  (ultima) => ultima && setPagina(ultima, true),
  { immediate: true },
);
</script>

<template>
  <div class="pila">
    <Encabezado :titulo="definition.plural">
      <template v-if="puedeCrear" #acciones>
        <Boton :to="rutaNueva">
          <IconPlus :size="18" aria-hidden="true" />
          {{ nuevo }}
        </Boton>
      </template>
    </Encabezado>

    <div v-if="puedeBuscar" class="busqueda">
      <IconSearch :size="18" aria-hidden="true" />
      <input
        type="search"
        class="control"
        :placeholder="hayCamposDeTexto ? 'Buscar...' : 'Buscar por Id...'"
        :aria-label="`Buscar ${definition.plural.toLowerCase()}`"
        :value="estado.busqueda"
        @input="setBusqueda(($event.target as HTMLInputElement).value)"
      />
    </div>

    <ErrorApi v-if="error" :error="error" :titulo="`No se pudieron cargar ${definition.plural.toLowerCase()}`" />

    <IndicadorCarga v-if="isPending" />
    <div v-else class="tabla-marco">
      <table class="tabla" :class="{ recargando: isFetching }">
        <thead>
          <tr>
            <th v-for="c in columnas" :key="c.name" scope="col" :aria-sort="ordenDe(c)">
              <button v-if="c.sortable" type="button" class="orden" @click="alternarOrden(c.name)">
                {{ c.label }}
                <component
                  :is="ordenDe(c) === 'descending' ? IconArrowDown : IconArrowUp"
                  :size="16"
                  aria-hidden="true"
                  :class="{ inactiva: ordenDe(c) === 'none' }"
                />
              </button>
              <template v-else>{{ c.label }}</template>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="f in filas" :key="f.ruta" class="fila" @click="router.push(alDetalle(f.ruta))">
            <td v-for="(texto, i) in f.celdas" :key="i">
              <!-- La primera columna es un link: navegable con teclado y abrible en otra pestaña. -->
              <RouterLink v-if="i === 0" :to="alDetalle(f.ruta)" @click.stop>{{ texto }}</RouterLink>
              <template v-else>{{ texto }}</template>
            </td>
          </tr>
          <tr v-if="filas.length === 0">
            <td :colspan="columnas.length">
              <div class="vacio">
                <span>{{ estado.busqueda ? 'No hay resultados para la búsqueda.' : 'Todavía no hay registros.' }}</span>
                <Boton v-if="!estado.busqueda && puedeCrear" variante="suave" :to="rutaNueva">
                  <IconPlus :size="18" aria-hidden="true" />
                  {{ nuevo }}
                </Boton>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <Paginador
      etiqueta="Paginación"
      :total="total"
      :pagina="estado.pagina"
      :tam="tam"
      :tamanios="TAMANIOS_PAGINA"
      @update:pagina="setPagina($event)"
      @update:tam="setTam"
    />
  </div>
</template>

<style scoped>
.busqueda {
  position: relative;
  max-width: 480px;
}

.busqueda svg {
  position: absolute;
  top: 11px;
  left: 12px;
  color: var(--tenue);
  pointer-events: none;
}

.busqueda input {
  padding-left: 38px;
}

.recargando {
  opacity: 0.55;
}

.fila {
  cursor: pointer;
}

.fila:hover {
  background: var(--superficie-activa);
}

.orden {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin: -4px -8px;
  padding: 4px 8px;
  border: 0;
  border-radius: 4px;
  background: none;
  color: inherit;
  font-weight: inherit;
  line-height: inherit;
  text-align: left;
  cursor: pointer;
}

.orden:hover {
  background: var(--accion-suave);
  color: var(--enlace);
}

th:is([aria-sort='ascending'], [aria-sort='descending']) {
  color: var(--texto);
}

/* La flecha reserva su lugar: ordenar no mueve las columnas. */
.inactiva {
  opacity: 0;
}

.orden:is(:hover, :focus-visible) .inactiva {
  opacity: 0.5;
}

.vacio {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 32px 0;
  color: var(--tenue);
}
</style>
