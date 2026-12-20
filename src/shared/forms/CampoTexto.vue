<script setup lang="ts">
import Campo from './Campo.vue';

/** Texto de una linea. Los atributos extra (autocomplete, autofocus, ...) van al <input>. */
defineOptions({ inheritAttrs: false });
defineProps<{
  modelValue: string;
  etiqueta: string;
  type?: 'text' | 'email';
  requerido?: boolean;
  ayuda?: string;
  error?: string;
}>();
const emit = defineEmits<{ 'update:modelValue': [valor: string]; salir: [] }>();
</script>

<template>
  <Campo v-slot="{ atributos }" :etiqueta="etiqueta" :requerido="requerido" :ayuda="ayuda" :error="error">
    <input
      v-bind="{ ...$attrs, ...atributos }"
      class="control"
      :type="type ?? 'text'"
      :value="modelValue"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @blur="emit('salir')"
    />
  </Campo>
</template>
