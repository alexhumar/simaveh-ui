<script setup lang="ts">
import IconArrowDown from '@tabler/icons-vue/icons/IconArrowDown';
import IconArrowUp from '@tabler/icons-vue/icons/IconArrowUp';
import IconPlus from '@tabler/icons-vue/icons/IconPlus';
import IconSearch from '@tabler/icons-vue/icons/IconSearch';
import { computed } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { useAuth } from '../../core/auth/auth';
import { entityPath, searchFieldsOf, textoNuevo, type EntityDefinition } from '../../entities/registry';
import BotonTexto from '../../shared/ui/BotonTexto.vue';
import EncabezadoPagina from '../../shared/ui/EncabezadoPagina.vue';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import IndicadorCarga from '../../shared/ui/IndicadorCarga.vue';
import PaginadorLista from '../../shared/ui/PaginadorLista.vue';
import { TAMANIOS_PAGINA } from './data/estado-listado';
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
  setBusqueda,
  setPagina,
  setTam,
  alternarOrden,
  columnas,
  encabezados,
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
</script>

<template>
  <div class="pila">
    <EncabezadoPagina :titulo="definition.plural">
      <template v-if="puedeCrear" #acciones>
        <BotonTexto :to="rutaNueva">
          <IconPlus :size="18" aria-hidden="true" />
          {{ nuevo }}
        </BotonTexto>
      </template>
    </EncabezadoPagina>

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
            <th v-for="c in encabezados" :key="c.name" scope="col" :aria-sort="c.ariaSort">
              <button v-if="c.sortable" type="button" class="orden" @click="alternarOrden(c.name)">
                {{ c.label }}
                <component
                  :is="c.ariaSort === 'descending' ? IconArrowDown : IconArrowUp"
                  :size="16"
                  aria-hidden="true"
                  :class="{ inactiva: c.ariaSort === 'none' }"
                />
              </button>
              <template v-else>{{ c.label }}</template>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="f in filas" :key="f.destino.path" class="fila" @click="router.push(f.destino)">
            <td v-for="(c, i) in f.celdas" :key="c.columna">
              <!-- La primera columna es un link: navegable con teclado y abrible en otra pestaña. -->
              <RouterLink v-if="i === 0" :to="f.destino" @click.stop>{{ c.texto }}</RouterLink>
              <template v-else>{{ c.texto }}</template>
            </td>
          </tr>
          <tr v-if="filas.length === 0">
            <td :colspan="columnas.length">
              <div class="vacio">
                <span>{{ estado.busqueda ? 'No hay resultados para la búsqueda.' : 'Todavía no hay registros.' }}</span>
                <BotonTexto v-if="!estado.busqueda && puedeCrear" variante="suave" :to="rutaNueva">
                  <IconPlus :size="18" aria-hidden="true" />
                  {{ nuevo }}
                </BotonTexto>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <PaginadorLista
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
