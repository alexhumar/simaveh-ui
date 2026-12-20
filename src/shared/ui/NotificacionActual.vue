<script setup lang="ts">
import IconX from '@tabler/icons-vue/icons/IconX';
import { useNotificacion } from '../../core/notificaciones';
import BotonIcono from './BotonIcono.vue';

const { actual, cerrar } = useNotificacion();
</script>

<template>
  <!-- La region esta siempre: asi el lector de pantalla anuncia el texto cuando aparece. -->
  <div class="region" role="status" aria-live="polite">
    <Transition name="notificacion">
      <div v-if="actual" :key="actual.id" class="notificacion" data-notificacion>
        <span>{{ actual.mensaje }}</span>
        <BotonIcono etiqueta="Cerrar" @click="cerrar"><IconX :size="18" aria-hidden="true" /></BotonIcono>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.region {
  position: fixed;
  inset: auto 16px 24px;
  z-index: 80;
  display: grid;
  justify-items: center;
  pointer-events: none;
}

.notificacion {
  grid-area: 1 / 1;
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 560px;
  padding: 8px 8px 8px 16px;
  border-radius: var(--radio);
  border-left: 6px solid var(--amarillo-vial);
  background: var(--asfalto);
  color: #fff;
  box-shadow: var(--sombra-flotante);
  pointer-events: auto;
  --foco: var(--amarillo-vial);
}

.notificacion :deep(button) {
  color: #fff;
}

.notificacion-enter-active,
.notificacion-leave-active {
  transition:
    opacity 0.18s,
    transform 0.18s;
}

.notificacion-enter-from,
.notificacion-leave-to {
  opacity: 0;
  transform: translateY(12px);
}
</style>
