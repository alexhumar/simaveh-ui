<script setup lang="ts">
import IconoGiro from './IconoGiro.vue';
</script>

<template>
  <div class="carga" role="progressbar" aria-label="Cargando"><IconoGiro :tamanio="36" /></div>
</template>

<style scoped>
.carga {
  display: grid;
  place-items: center;
  padding: 48px 16px;
  color: var(--enlace);
}
</style>
