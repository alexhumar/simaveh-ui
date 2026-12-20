<script setup lang="ts">
import IconX from '@tabler/icons-vue/icons/IconX';
import BotonIcono from '../ui/BotonIcono.vue';
import CampoMarco from './CampoMarco.vue';
import ListaDesplegable from './ListaDesplegable.vue';

/** Lista desplegable de un formulario. Si se puede vaciar (`opcional`), con un boton para quitar la seleccion. */
const modelo = defineModel<string | null>({ required: true });
defineProps<{
  opciones: { value: string; label: string }[];
  etiqueta: string;
  opcional?: boolean;
  requerido?: boolean;
  ayuda?: string;
  error?: string;
}>();
const emit = defineEmits<{ salir: [] }>();
</script>

<template>
  <CampoMarco v-slot="{ atributos }" :etiqueta="etiqueta" :requerido="requerido" :ayuda="ayuda" :error="error">
    <div class="selector">
      <ListaDesplegable v-bind="atributos" v-model="modelo" :opciones="opciones" @salir="emit('salir')" />
      <BotonIcono v-if="opcional && modelo !== null" etiqueta="Quitar selección" @click="modelo = null">
        <IconX :size="18" aria-hidden="true" />
      </BotonIcono>
    </div>
  </CampoMarco>
</template>

<style scoped>
.selector {
  display: flex;
  align-items: center;
  gap: 4px;
}
</style>
