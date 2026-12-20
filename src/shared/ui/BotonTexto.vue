<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, type RouteLocationRaw } from 'vue-router';
import IconoGiro from './IconoGiro.vue';

/**
 * Boton, o link con aspecto de boton si recibe `to`. El icono va adentro, antes del texto.
 * Con `cargando` queda deshabilitado y el giro reemplaza al icono.
 */
const props = withDefaults(
  defineProps<{
    variante?: 'primario' | 'secundario' | 'suave' | 'peligro' | 'peligro-suave';
    to?: RouteLocationRaw;
    type?: 'button' | 'submit';
    cargando?: boolean;
    disabled?: boolean;
  }>(),
  { variante: 'primario', to: undefined, type: 'button' },
);

const propio = computed(() =>
  props.to ? { to: props.to } : { type: props.type, disabled: props.disabled || props.cargando },
);
</script>

<template>
  <component
    :is="to ? RouterLink : 'button'"
    v-bind="propio"
    class="boton"
    :class="[variante, { cargando }]"
    :aria-busy="cargando || undefined"
  >
    <IconoGiro v-if="cargando" />
    <slot />
  </component>
</template>

<style scoped>
.boton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 40px;
  padding: 6px 16px;
  border: 1px solid transparent;
  border-radius: var(--radio-control);
  font-weight: 600;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.12s;
}

.boton :deep(svg) {
  flex: none;
}

.cargando :deep(svg:not(.giro)) {
  display: none;
}

.primario {
  background: var(--accion);
  color: #fff;
}

.primario:hover:not(:disabled) {
  background: var(--accion-activa);
}

.secundario {
  background: var(--superficie);
  border-color: var(--borde-control);
  color: var(--enlace);
}

.secundario:hover:not(:disabled) {
  background: var(--accion-suave);
}

.suave {
  background: var(--accion-suave);
  color: var(--enlace);
}

.suave:hover:not(:disabled) {
  border-color: var(--enlace);
}

.peligro {
  background: #b3261e;
  color: #fff;
}

.peligro:hover:not(:disabled) {
  background: #8f1d16;
}

.peligro-suave {
  background: var(--superficie);
  border-color: var(--rojo);
  color: var(--rojo);
}

.peligro-suave:hover:not(:disabled) {
  background: var(--rojo-fondo);
}

.boton:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
