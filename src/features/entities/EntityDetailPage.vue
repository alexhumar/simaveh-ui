<script setup lang="ts">
import IconArrowLeft from '@tabler/icons-vue/icons/IconArrowLeft';
import IconPencil from '@tabler/icons-vue/icons/IconPencil';
import IconTrash from '@tabler/icons-vue/icons/IconTrash';
import { computed, ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { useAuth } from '../../core/auth/auth';
import { notificar } from '../../core/notificaciones';
import {
  ENTITIES,
  concordar,
  displayEntity,
  entityPath,
  fieldLabel,
  formatValue,
  keyOf,
  setOfEntity,
  type EntityDefinition,
} from '../../entities/registry';
import type { EntityKey, EntityRecord } from '../../entities/types';
import BotonTexto from '../../shared/ui/BotonTexto.vue';
import ConfirmarDialogo from '../../shared/ui/ConfirmarDialogo.vue';
import EncabezadoPagina from '../../shared/ui/EncabezadoPagina.vue';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import IndicadorCarga from '../../shared/ui/IndicadorCarga.vue';
import PlacaPatente from '../../shared/ui/PlacaPatente.vue';
import RelationCollection from './RelationCollection.vue';
import { useDeleteEntity, useEntity } from './data/entity-queries';
import { rutaListado } from './data/estado-listado';

/** Detalle de una entidad: campos, relaciones simples (con link) y un bloque por coleccion. */
const props = defineProps<{ definition: EntityDefinition; entityKey: EntityKey }>();

const router = useRouter();
const { permisos } = useAuth();

const simples = computed(() => props.definition.navigations.filter((n) => !n.collection));
const colecciones = computed(() => props.definition.navigations.filter((n) => n.collection));

const { data, error, isPending } = useEntity(
  () => props.definition.set,
  () => props.entityKey,
  () => ({ $expand: simples.value.length ? simples.value.map((n) => n.name) : undefined }),
);
const borrar = useDeleteEntity(() => props.definition.set);
const confirmando = ref(false);

/** Volver (y despues de eliminar): al listado como se dejo, si se vino desde ahi (viaja en el historial). */
const listado = rutaListado(props.definition.set, history.state);
const titulo = computed(() => displayEntity(data.value, props.definition.type));
const migas = computed(() => [{ label: props.definition.plural, to: listado }]);
const puedeModificar = computed(() => permisos.value.puedeModificar(props.definition.set));
const puedeBorrar = computed(() => permisos.value.puedeBorrar(props.definition.set));
const rutaEditar = computed(() => `${entityPath(props.definition.set, props.entityKey)}/editar`);
const nombre = computed(() => props.definition.singular.toLowerCase());

/** Campos y relaciones simples, ya formateados; las relaciones asignadas llevan link a su detalle. */
const filas = computed<{ nombre: string; label: string; texto: string; ruta?: string }[]>(() => {
  const entidad = data.value;
  if (!entidad) return [];
  const campos = props.definition.fields.map((f) => ({
    nombre: f.name,
    label: fieldLabel(f.name),
    texto: formatValue(entidad[f.name], f),
  }));
  const relaciones = simples.value.map((n) => {
    const relacionada = entidad[n.name] as EntityRecord | null | undefined;
    const set = relacionada ? setOfEntity(relacionada, n.targetSets) : undefined;
    return {
      nombre: n.name,
      label: fieldLabel(n.name),
      texto: displayEntity(relacionada, n.targetType),
      ruta: relacionada && set ? entityPath(set, keyOf(ENTITIES[set], relacionada)) : undefined,
    };
  });
  return [...campos, ...relaciones];
});

function alEliminar() {
  notificar(`${props.definition.singular} ${concordar(props.definition, 'eliminad')}.`);
  void router.push(listado);
}
</script>

<template>
  <IndicadorCarga v-if="isPending" />
  <!-- Al eliminar, la consulta se vuelve a pedir y da 404: no se muestra mientras este el dialogo. -->
  <ErrorApi v-else-if="error && !confirmando" :error="error" :titulo="`No se pudo cargar ${nombre}`" />
  <div v-else class="pila">
    <EncabezadoPagina :migas="migas">
      <PlacaPatente v-if="definition.tituloComo === 'patente'" :valor="titulo" grande />
      <template v-else>{{ titulo }}</template>
      <template #acciones>
        <BotonTexto variante="secundario" :to="listado">
          <IconArrowLeft :size="18" aria-hidden="true" />
          Volver
        </BotonTexto>
        <BotonTexto v-if="puedeModificar" :to="rutaEditar">
          <IconPencil :size="18" aria-hidden="true" />
          Editar
        </BotonTexto>
        <BotonTexto v-if="puedeBorrar" variante="peligro-suave" @click="confirmando = true">
          <IconTrash :size="18" aria-hidden="true" />
          Eliminar
        </BotonTexto>
      </template>
    </EncabezadoPagina>

    <section class="superficie" aria-label="Datos">
      <dl>
        <div v-for="f in filas" :key="f.nombre">
          <dt>{{ f.label }}</dt>
          <dd>
            <RouterLink v-if="f.ruta" :to="f.ruta">{{ f.texto }}</RouterLink>
            <template v-else>{{ f.texto }}</template>
          </dd>
        </div>
      </dl>
    </section>

    <div v-if="colecciones.length > 0" class="colecciones">
      <RelationCollection
        v-for="n in colecciones"
        :key="n.name"
        :set="definition.set"
        :entity-key="entityKey"
        :navigation="n"
      />
    </div>

    <ConfirmarDialogo
      v-if="confirmando"
      :titulo="`Eliminar ${nombre}`"
      confirmar="Eliminar"
      :accion="() => borrar.mutateAsync(entityKey)"
      @cerrar="confirmando = false"
      @hecho="alEliminar"
    >
      ¿Eliminar <b>{{ titulo }}</b>? Esta acción no se puede deshacer.
    </ConfirmarDialogo>
  </div>
</template>

<style scoped>
dl {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
  gap: 18px 24px;
}

dt {
  color: var(--tenue);
  font-size: 0.875rem;
}

dd {
  font-size: 1.0625rem;
  font-weight: 500;
  overflow-wrap: anywhere;
}

.colecciones {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 400px), 1fr));
  gap: 20px;
}
</style>
