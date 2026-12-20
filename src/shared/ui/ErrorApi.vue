<script setup lang="ts">
import { computed } from 'vue';
import { getApiErrorMessages } from '../../lib/odata';
import AvisoEstado from './AvisoEstado.vue';

/** Error de la API como aviso rojo, con un mensaje o una lista de mensajes (`getApiErrorMessages`). */
const props = withDefaults(defineProps<{ error: unknown; titulo?: string }>(), {
  titulo: 'No se pudo completar la operación',
});
const mensajes = computed(() => getApiErrorMessages(props.error));
</script>

<template>
  <AvisoEstado color="rojo" :titulo="titulo">
    <template v-if="mensajes.length === 1">{{ mensajes[0] }}</template>
    <ul v-else>
      <li v-for="m in mensajes" :key="m">{{ m }}</li>
    </ul>
  </AvisoEstado>
</template>

<style scoped>
ul {
  padding-left: 1.1em;
  list-style: disc;
}
</style>
