<script setup lang="ts">
import { computed } from 'vue';
import { useAuth } from '../../core/auth/auth';
import type { EntityDefinition } from '../../entities/registry';
import type { EntityKey } from '../../entities/types';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import IndicadorCarga from '../../shared/ui/IndicadorCarga.vue';
import SinAcceso from '../../shared/ui/SinAcceso.vue';
import EntityForm from './EntityForm.vue';
import { relacionesAsignables } from './data/campos-formulario';
import { useEntity } from './data/entity-queries';

/** Alta (`/:slug/nueva`, sin clave) o edicion (`/:slug/:id/editar`) de una entidad: permisos y carga. */
const props = defineProps<{ definition: EntityDefinition; entityKey?: EntityKey }>();

const { permisos } = useAuth();
const permitido = computed(() => {
  const { set } = props.definition;
  return props.entityKey === undefined ? permisos.value.puedeCrear(set) : permisos.value.puedeModificar(set);
});

/** En edicion: la entidad con sus relaciones asignables, para cargar los valores iniciales. */
const { data, error } = useEntity(
  () => props.definition.set,
  () => (permitido.value ? props.entityKey : undefined),
  () => {
    const relaciones = relacionesAsignables(props.definition);
    return { $expand: relaciones.length ? relaciones.map((n) => n.name) : undefined };
  },
);
</script>

<template>
  <SinAcceso v-if="!permitido" />
  <EntityForm v-if="permitido && (entityKey === undefined || data)" v-bind="props" :entity="data" />
  <ErrorApi v-else-if="error" :error="error" :titulo="`No se pudo cargar ${definition.singular.toLowerCase()}`" />
  <IndicadorCarga v-else-if="permitido" />
</template>
