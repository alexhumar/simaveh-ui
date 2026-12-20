<script setup lang="ts">
import { computed, type Component } from 'vue';
import { RouterLink, useRoute } from 'vue-router';

/** Link del menu; el de la seccion actual (tambien en sus subrutas, salvo `exacto`) se ve como una placa blanca. */
const props = defineProps<{ to: string; label: string; icono?: Component; exacto?: boolean }>();
const route = useRoute();
const activo = computed(
  () => route.path === props.to || (!props.exacto && `${route.path}/`.startsWith(`${props.to}/`)),
);
</script>

<template>
  <RouterLink :to="to" class="enlace" :class="{ activo }" :aria-current="activo ? 'page' : undefined">
    <component :is="icono" v-if="icono" :size="20" aria-hidden="true" />
    <span>{{ label }}</span>
  </RouterLink>
</template>

<style scoped>
.enlace {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 36px;
  padding: 6px 10px;
  border-radius: var(--radio-control);
  color: inherit;
  line-height: 1.25;
  text-decoration: none;
}

.enlace:hover {
  background: rgb(255 255 255 / 0.12);
}

.activo,
.activo:hover {
  background: #fff;
  color: var(--petroleo-profundo);
  font-weight: 600;
}

.enlace svg {
  flex: none;
}
</style>
