<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import type { EntitySet } from '../../api/generated/entities';
import { ENTITIES, entityPath } from '../../entities/registry';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import { useEntityList } from '../entities/data/entity-queries';

/** Un renglon del cartel: total de un entity set, con link al listado. */
const props = defineProps<{ set: EntitySet }>();
const plural = computed(() => ENTITIES[props.set].plural);
const ruta = computed(() => entityPath(props.set));
const numero = new Intl.NumberFormat('es-AR');

// $top=0 + $count=true: solo el total.
const { data, error } = useEntityList(() => props.set, { $top: 0, $count: true });
const total = computed(() => {
  const cantidad = data.value?.['@odata.count'];
  return cantidad === undefined ? '—' : numero.format(cantidad);
});
</script>

<template>
  <ErrorApi v-if="error" :error="error" :titulo="`No se pudo cargar ${plural.toLowerCase()}`" />
  <RouterLink v-else :to="ruta">
    <span>{{ plural }}</span>
    <span class="total">{{ total }}</span>
  </RouterLink>
</template>

<style scoped>
a {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 5px 10px;
  border-radius: var(--radio-control);
  color: #fff;
  font-family: var(--condensada);
  font-size: 1.5rem;
  font-weight: 500;
  line-height: 1.2;
  text-decoration: none;
}

a:hover {
  background: rgb(255 255 255 / 0.14);
}

.total {
  font-size: 1.75rem;
  font-weight: 600;
}
</style>
