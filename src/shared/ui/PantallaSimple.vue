<script setup lang="ts">
import Boton from './Boton.vue';

/** Pantalla de un solo mensaje, con la salida al inicio. */
defineProps<{ titulo: string; texto: string }>();
</script>

<template>
  <div class="pila simple">
    <h2>{{ titulo }}</h2>
    <p class="tenue">{{ texto }}</p>
    <Boton to="/">Volver al inicio</Boton>
  </div>
</template>

<style scoped>
.simple {
  align-items: flex-start;
  padding-top: 32px;
}
</style>
