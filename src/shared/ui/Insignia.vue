<script setup lang="ts">
import { computed } from 'vue';
import { coloresDe, type ColorEstado } from './estados';

/** Etiqueta corta de estado. Con `borde`, sin fondo (para datos secundarios). */
const props = withDefaults(defineProps<{ color?: ColorEstado; borde?: boolean }>(), { color: 'gris' });
const estilo = computed(() => coloresDe(props.color));
</script>

<template>
  <span class="insignia" :class="{ borde }" :style="estilo"><slot /></span>
</template>

<style scoped>
.insignia {
  display: inline-block;
  padding: 1px 8px;
  border: 1px solid transparent;
  border-radius: 4px;
  background: var(--estado-fondo);
  color: var(--estado);
  font-size: 0.875rem;
  font-weight: 600;
  white-space: nowrap;
}

.borde {
  background: none;
  border-color: var(--borde-control);
  font-size: 0.8125rem;
  font-weight: 500;
}
</style>
