<script setup lang="ts">
import { ref, watch } from 'vue';
import { formatearNumero, limpiarNumero, parsearNumero } from '../../lib/numero';
import Campo from './Campo.vue';

/**
 * Numero con formato argentino (coma decimal y punto de miles). El valor es un numero o null.
 * No es `type="number"`: ahi `1.234` se podria guardar como 1,234 sin aviso.
 */
const props = defineProps<{
  modelValue: number | null;
  etiqueta: string;
  entero?: boolean;
  /** Para numeros que no son cantidades, como un año. */
  sinMiles?: boolean;
  requerido?: boolean;
  ayuda?: string;
  error?: string;
}>();
const emit = defineEmits<{ 'update:modelValue': [valor: number | null]; salir: [] }>();

const formatear = () => formatearNumero(props.modelValue, props.sinMiles);
const texto = ref(formatear());

// Cambio desde afuera: mientras se escribe, el texto ya representa el valor y no se toca.
watch(
  () => props.modelValue,
  (valor) => {
    if (parsearNumero(texto.value) !== valor) texto.value = formatear();
  },
);

function escribir(evento: Event) {
  const input = evento.target as HTMLInputElement;
  texto.value = limpiarNumero(input.value, props.entero);
  // Si la limpieza deja el mismo texto que antes, Vue no vuelve a escribir el input.
  if (input.value !== texto.value) input.value = texto.value;
  emit('update:modelValue', parsearNumero(texto.value));
}

/** Al salir se aplica el formato (puntos de miles). */
function salir() {
  texto.value = formatear();
  emit('salir');
}
</script>

<template>
  <Campo v-slot="{ atributos }" :etiqueta="etiqueta" :requerido="requerido" :ayuda="ayuda" :error="error">
    <input
      v-bind="atributos"
      class="control"
      type="text"
      :inputmode="entero ? 'numeric' : 'decimal'"
      :value="texto"
      @input="escribir"
      @blur="salir"
    />
  </Campo>
</template>
