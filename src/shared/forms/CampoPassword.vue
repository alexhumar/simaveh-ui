<script setup lang="ts">
import IconEye from '@tabler/icons-vue/icons/IconEye';
import IconEyeOff from '@tabler/icons-vue/icons/IconEyeOff';
import { ref } from 'vue';
import BotonIcono from '../ui/BotonIcono.vue';
import CampoMarco from './CampoMarco.vue';

/** Contraseña, con un boton para verla. */
const modelo = defineModel<string>({ required: true });
defineProps<{
  etiqueta: string;
  autocomplete: 'current-password' | 'new-password';
  requerido?: boolean;
  ayuda?: string;
  error?: string;
}>();
const emit = defineEmits<{ salir: [] }>();
const visible = ref(false);
</script>

<template>
  <CampoMarco v-slot="{ atributos }" :etiqueta="etiqueta" :requerido="requerido" :ayuda="ayuda" :error="error">
    <div class="control-con-boton">
      <input
        v-bind="atributos"
        class="control"
        :type="visible ? 'text' : 'password'"
        :autocomplete="autocomplete"
        v-model="modelo"
        @blur="emit('salir')"
      />
      <BotonIcono :etiqueta="visible ? 'Ocultar contraseña' : 'Mostrar contraseña'" @click="visible = !visible">
        <component :is="visible ? IconEyeOff : IconEye" :size="18" aria-hidden="true" />
      </BotonIcono>
    </div>
  </CampoMarco>
</template>
