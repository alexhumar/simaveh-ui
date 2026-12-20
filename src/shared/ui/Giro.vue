<script setup lang="ts">
/** Circulo girando: carga de un boton o de una pantalla. Hereda el color del texto. */
defineProps<{ tamanio?: number }>();
</script>

<template>
  <svg class="giro" :width="tamanio ?? 18" :height="tamanio ?? 18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-opacity="0.25" stroke-width="3" />
    <path d="M12 2.5a9.5 9.5 0 0 1 9.5 9.5" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
  </svg>
</template>

<style scoped>
.giro {
  flex: none;
  animation: girar 0.8s linear infinite;
}

@keyframes girar {
  to {
    transform: rotate(1turn);
  }
}
</style>
