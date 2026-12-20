<script lang="ts">
/** Valor de una fecha a medio cargar: no es vacia ni valida, asi que el schema la tiene que rechazar. */
export const FECHA_INCOMPLETA = 'incompleta';
</script>

<script setup lang="ts">
import { onMounted, useTemplateRef, watch } from 'vue';
import CampoMarco from './CampoMarco.vue';

/**
 * Fecha y hora con el control del navegador. El valor es texto local (`aaaa-mm-ddTHH:mm`), '' si esta vacio o
 * FECHA_INCOMPLETA: el navegador informa una fecha a medio cargar como vacia, y sin esto se guardaria sin aviso.
 */
const modelo = defineModel<string>({ required: true });
defineProps<{
  etiqueta: string;
  requerido?: boolean;
  ayuda?: string;
  error?: string;
}>();
const emit = defineEmits<{ salir: [] }>();

// El valor se escribe a mano: con `:value`, Vue borraria una fecha a medio cargar.
const input = useTemplateRef('input');
function mostrar() {
  if (input.value && modelo.value !== FECHA_INCOMPLETA && input.value.value !== modelo.value)
    input.value.value = modelo.value;
}
onMounted(mostrar);
watch(modelo, mostrar);

function leer() {
  const { value, validity } = input.value!;
  modelo.value = validity.badInput ? FECHA_INCOMPLETA : value;
}
function salir() {
  leer();
  emit('salir');
}
</script>

<template>
  <CampoMarco v-slot="{ atributos }" :etiqueta="etiqueta" :requerido="requerido" :ayuda="ayuda" :error="error">
    <input
      ref="input"
      v-bind="atributos"
      class="control"
      type="datetime-local"
      @input="leer"
      @keydown.enter="leer"
      @blur="salir"
    />
  </CampoMarco>
</template>
