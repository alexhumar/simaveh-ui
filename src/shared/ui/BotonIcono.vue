<script setup lang="ts">
import IconoGiro from './IconoGiro.vue';

/** Boton que solo muestra un icono: `etiqueta` es su nombre accesible. */
defineProps<{ etiqueta: string; cargando?: boolean; disabled?: boolean }>();
</script>

<template>
  <button type="button" class="boton-icono" :aria-label="etiqueta" :disabled="disabled || cargando">
    <IconoGiro v-if="cargando" />
    <slot v-else />
  </button>
</template>

<style scoped>
.boton-icono {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 0;
  border-radius: var(--radio-control);
  background: transparent;
  color: var(--tenue);
  cursor: pointer;
}

.boton-icono:hover:not(:disabled) {
  background: var(--accion-suave);
  color: var(--enlace);
}

.boton-icono:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
