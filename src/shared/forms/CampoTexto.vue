<script setup lang="ts">
import CampoMarco from './CampoMarco.vue';

/** Texto de una linea. Los atributos extra (autocomplete, autofocus, ...) van al <input>. */
defineOptions({ inheritAttrs: false });
const modelo = defineModel<string>({ required: true });
defineProps<{
  etiqueta: string;
  type?: 'text' | 'email';
  requerido?: boolean;
  ayuda?: string;
  error?: string;
}>();
const emit = defineEmits<{ salir: [] }>();
</script>

<template>
  <CampoMarco v-slot="{ atributos }" :etiqueta="etiqueta" :requerido="requerido" :ayuda="ayuda" :error="error">
    <input
      v-bind="{ ...$attrs, ...atributos }"
      class="control"
      :type="type ?? 'text'"
      v-model="modelo"
      @blur="emit('salir')"
    />
  </CampoMarco>
</template>
