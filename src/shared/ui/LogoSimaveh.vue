<script setup lang="ts">
/**
 * Marca de SiMaVeh: un cartel vial con una ruta en perspectiva. Es decorativa: siempre va junto al nombre.
 * El mismo dibujo esta en `public/favicon.svg`.
 */
defineProps<{ tamanio?: number }>();
</script>

<template>
  <svg :width="tamanio ?? 28" :height="tamanio ?? 28" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="7" fill="#123f52" stroke="#fff" stroke-width="1.5" />
    <path d="M10 26.5 14.4 6.5M22 26.5 17.6 6.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round" />
    <path d="M16 25v-3.2M16 18v-2.6M16 12.2v-1.8" stroke="#f2b705" stroke-width="2" stroke-linecap="round" />
  </svg>
</template>

<style scoped>
svg {
  flex: none;
}
</style>
