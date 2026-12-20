<script setup lang="ts">
import IconEye from '@tabler/icons-vue/icons/IconEye';
import IconEyeOff from '@tabler/icons-vue/icons/IconEyeOff';
import { ref } from 'vue';
import BotonIcono from '../ui/BotonIcono.vue';
import Campo from './Campo.vue';

/** Contraseña, con un boton para verla. */
defineProps<{
  modelValue: string;
  etiqueta: string;
  autocomplete: 'current-password' | 'new-password';
  requerido?: boolean;
  ayuda?: string;
  error?: string;
}>();
const emit = defineEmits<{ 'update:modelValue': [valor: string]; salir: [] }>();
const visible = ref(false);
</script>

<template>
  <Campo v-slot="{ atributos }" :etiqueta="etiqueta" :requerido="requerido" :ayuda="ayuda" :error="error">
    <div class="control-con-boton">
      <input
        v-bind="atributos"
        class="control"
        :type="visible ? 'text' : 'password'"
        :autocomplete="autocomplete"
        :value="modelValue"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        @blur="emit('salir')"
      />
      <BotonIcono :etiqueta="visible ? 'Ocultar contraseña' : 'Mostrar contraseña'" @click="visible = !visible">
        <component :is="visible ? IconEyeOff : IconEye" :size="18" aria-hidden="true" />
      </BotonIcono>
    </div>
  </Campo>
</template>
