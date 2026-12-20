<script lang="ts">
/** Valor de una fecha a medio cargar: no es vacia ni valida, asi que el schema la tiene que rechazar. */
export const FECHA_INCOMPLETA = 'incompleta';
</script>

<script setup lang="ts">
import { onMounted, useTemplateRef, watch } from 'vue';
import Campo from './Campo.vue';

/**
 * Fecha y hora con el control del navegador. El valor es texto local (`aaaa-mm-ddTHH:mm`), '' si esta vacio o
 * FECHA_INCOMPLETA: el navegador informa una fecha a medio cargar como vacia, y sin esto se guardaria sin aviso.
 */
const props = defineProps<{
  modelValue: string;
  etiqueta: string;
  requerido?: boolean;
  ayuda?: string;
  error?: string;
}>();
const emit = defineEmits<{ 'update:modelValue': [valor: string]; salir: [] }>();

// El valor se escribe a mano: con `:value`, Vue borraria una fecha a medio cargar.
const input = useTemplateRef('input');
function mostrar() {
  const { modelValue } = props;
  if (input.value && modelValue !== FECHA_INCOMPLETA && input.value.value !== modelValue)
    input.value.value = modelValue;
}
onMounted(mostrar);
watch(() => props.modelValue, mostrar);

function leer() {
  const { value, validity } = input.value!;
  emit('update:modelValue', validity.badInput ? FECHA_INCOMPLETA : value);
}
function salir() {
  leer();
  emit('salir');
}
</script>

<template>
  <Campo v-slot="{ atributos }" :etiqueta="etiqueta" :requerido="requerido" :ayuda="ayuda" :error="error">
    <input
      ref="input"
      v-bind="atributos"
      class="control"
      type="datetime-local"
      @input="leer"
      @keydown.enter="leer"
      @blur="salir"
    />
  </Campo>
</template>
