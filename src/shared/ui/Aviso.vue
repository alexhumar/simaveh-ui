<script setup lang="ts">
import { computed } from 'vue';
import { coloresDe, type ColorEstado } from './estados';

/** Aviso con titulo opcional, sobre el fondo suave del color del estado. */
const props = withDefaults(defineProps<{ color?: ColorEstado; titulo?: string }>(), {
  color: 'rojo',
  titulo: undefined,
});
const estilo = computed(() => coloresDe(props.color));
</script>

<template>
  <div role="alert" class="aviso" :style="estilo">
    <div v-if="titulo" class="titulo">{{ titulo }}</div>
    <div><slot /></div>
  </div>
</template>

<style scoped>
.aviso {
  padding: 12px 16px;
  border: 1px solid color-mix(in srgb, var(--estado) 45%, transparent);
  border-radius: var(--radio);
  background: var(--estado-fondo);
  color: var(--texto);
}

.titulo {
  font-weight: 600;
  color: var(--estado);
}
</style>
