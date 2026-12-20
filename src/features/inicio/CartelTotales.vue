<script setup lang="ts">
import type { EntitySet } from '../../api/generated/entities';
import FilaTotal from './FilaTotal.vue';

/** Totales de las entidades destacadas, como un cartel de distancias: cada renglon lleva a su listado. */
defineProps<{ sets: EntitySet[] }>();
</script>

<template>
  <ul class="cartel">
    <li v-for="s in sets" :key="s"><FilaTotal :set="s" /></li>
  </ul>
</template>

<style scoped>
ul {
  padding: 20px 18px;
}
</style>
