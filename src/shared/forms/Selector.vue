<script setup lang="ts">
import IconX from '@tabler/icons-vue/icons/IconX';
import BotonIcono from '../ui/BotonIcono.vue';
import Campo from './Campo.vue';
import Desplegable from './Desplegable.vue';

/** Lista desplegable de un formulario. Si se puede vaciar (`opcional`), con un boton para quitar la seleccion. */
defineProps<{
  modelValue: string | null;
  opciones: { value: string; label: string }[];
  etiqueta: string;
  opcional?: boolean;
  requerido?: boolean;
  ayuda?: string;
  error?: string;
}>();
const emit = defineEmits<{ 'update:modelValue': [valor: string | null]; salir: [] }>();
</script>

<template>
  <Campo v-slot="{ atributos }" :etiqueta="etiqueta" :requerido="requerido" :ayuda="ayuda" :error="error">
    <div class="selector">
      <Desplegable
        v-bind="atributos"
        :model-value="modelValue"
        :opciones="opciones"
        @update:model-value="(v) => emit('update:modelValue', v)"
        @salir="emit('salir')"
      />
      <BotonIcono
        v-if="opcional && modelValue !== null"
        etiqueta="Quitar selección"
        @click="emit('update:modelValue', null)"
      >
        <IconX :size="18" aria-hidden="true" />
      </BotonIcono>
    </div>
  </Campo>
</template>

<style scoped>
.selector {
  display: flex;
  align-items: center;
  gap: 4px;
}
</style>
