<script setup lang="ts">
import BotonTexto from './BotonTexto.vue';

/** Pantalla de un solo mensaje, con la salida al inicio. */
defineProps<{ titulo: string; texto: string }>();
</script>

<template>
  <div class="pila simple">
    <h2>{{ titulo }}</h2>
    <p class="tenue">{{ texto }}</p>
    <BotonTexto to="/">Volver al inicio</BotonTexto>
  </div>
</template>

<style scoped>
.simple {
  align-items: flex-start;
  padding-top: 32px;
}
</style>
