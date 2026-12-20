<script setup lang="ts">
import { ref } from 'vue';
import BotonTexto from './BotonTexto.vue';
import DialogoModal from './DialogoModal.vue';
import ErrorApi from './ErrorApi.vue';

/**
 * Confirmacion de una accion destructiva, con su error y su estado de carga adentro. El mensaje va en el slot.
 * Si `accion` se resuelve emite `hecho`; si falla, queda abierto y muestra el error.
 */
const props = defineProps<{
  titulo: string;
  /** Texto del boton de confirmacion (rojo). */
  confirmar: string;
  tituloError?: string;
  accion: () => Promise<unknown>;
}>();
const emit = defineEmits<{ cerrar: []; hecho: [] }>();

const pendiente = ref(false);
const error = ref<unknown>(null);

async function ejecutar() {
  pendiente.value = true;
  error.value = null;
  try {
    await props.accion();
    emit('hecho');
  } catch (e) {
    error.value = e;
  } finally {
    pendiente.value = false;
  }
}
</script>

<template>
  <DialogoModal :titulo="titulo" @cerrar="emit('cerrar')">
    <div class="pila">
      <p><slot /></p>
      <ErrorApi v-if="error !== null" :error="error" :titulo="tituloError" />
      <div class="acciones">
        <BotonTexto variante="secundario" @click="emit('cerrar')">Cancelar</BotonTexto>
        <BotonTexto variante="peligro" :cargando="pendiente" @click="ejecutar">{{ confirmar }}</BotonTexto>
      </div>
    </div>
  </DialogoModal>
</template>
