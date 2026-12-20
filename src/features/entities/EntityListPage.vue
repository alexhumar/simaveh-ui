<script setup lang="ts">
import IconArrowDown from '@tabler/icons-vue/icons/IconArrowDown';
import IconArrowUp from '@tabler/icons-vue/icons/IconArrowUp';
import IconPlus from '@tabler/icons-vue/icons/IconPlus';
import IconSearch from '@tabler/icons-vue/icons/IconSearch';
import { computed } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { useAuth } from '../../core/auth/auth';
import { entityPath, searchFieldsOf, textoNuevo, type EntityDefinition } from '../../entities/registry';
import Boton from '../../shared/ui/Boton.vue';
import Encabezado from '../../shared/ui/Encabezado.vue';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import IndicadorCarga from '../../shared/ui/IndicadorCarga.vue';
import Paginador from '../../shared/ui/Paginador.vue';
import type { Columna } from './data/columnas-listado';
import { TAMANIOS_PAGINA, estadoDesdeListado } from './data/estado-listado';
import { useListadoEntidad } from './data/listado-entidad';

/**
 * Listado de un entity set: busqueda, orden por columna y paginacion, con el estado en la URL
 * (ver `useListadoEntidad`).
 */
const props = defineProps<{ definition: EntityDefinition }>();

const router = useRouter();
const { permisos } = useAuth();
const {
  estado,
  search,
  setBusqueda,
  setPagina,
  setTam,
  alternarOrden,
  columnas,
  tam,
  filas,
  total,
  error,
  isPending,
  isFetching,
} = useListadoEntidad(() => props.definition);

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
