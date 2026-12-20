<script setup lang="ts">
import {
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  type PointerDownOutsideEvent,
} from 'reka-ui';

/**
 * Dialogo modal. Se abre al montarlo (`v-if` en quien lo usa), asi cada apertura arranca con el formulario limpio, y
 * pide cerrarse con `cerrar` (Escape, click afuera). Los botones van en el contenido, con la clase `acciones`.
 */
withDefaults(defineProps<{ titulo: string; ancho?: number }>(), { ancho: 440 });
const emit = defineEmits<{ cerrar: [] }>();

/** Un click en la barra de scroll del velo no cierra el dialogo. */
function alTocarAfuera(evento: PointerDownOutsideEvent) {
  const { offsetX, offsetY, target } = evento.detail.originalEvent;
  const velo = target as HTMLElement;
  if (offsetX > velo.clientWidth || offsetY > velo.clientHeight) evento.preventDefault();
}
</script>

<template>
  <DialogRoot :open="true" @update:open="(abierto) => !abierto && emit('cerrar')">
    <DialogPortal>
      <DialogOverlay class="velo">
        <DialogContent
          class="dialogo"
          :style="{ maxWidth: `${ancho}px` }"
          :aria-describedby="undefined"
          @pointer-down-outside="alTocarAfuera"
        >
          <DialogTitle as="h2" class="titulo">{{ titulo }}</DialogTitle>
          <slot />
        </DialogContent>
      </DialogOverlay>
    </DialogPortal>
  </DialogRoot>
</template>

<style scoped>
.velo {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: grid;
  place-items: center;
  overflow-y: auto;
  padding: 24px 16px;
  background: rgb(18 26 31 / 0.55);
  animation: aparecer 0.14s ease-out;
}

.dialogo {
  width: 100%;
  padding: 24px;
  background: var(--superficie);
  border-top: 8px solid var(--cartel);
  border-radius: var(--radio);
  box-shadow: var(--sombra-flotante);
}

.titulo {
  margin-bottom: 16px;
  font-size: 1.75rem;
}

@keyframes aparecer {
  from {
    opacity: 0;
  }
}
</style>
