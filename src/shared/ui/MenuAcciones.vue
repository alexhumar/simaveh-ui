<script lang="ts">
import type { Component } from 'vue';

export interface AccionMenu {
  label: string;
  icono: Component;
  accion: () => void;
  disabled?: boolean;
  /** Accion destructiva o de salida: va separada y en rojo. */
  peligro?: boolean;
}
</script>

<script setup lang="ts">
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRoot,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from 'reka-ui';
import { nextTick } from 'vue';

/** Menu desplegable de acciones. El slot es el boton que lo abre; `titulo`, un texto informativo arriba. */
defineProps<{ acciones: AccionMenu[]; titulo?: string }>();

// La accion corre cuando el menu ya devolvio el foco a su boton: si abre un dialogo, al cerrarlo el foco vuelve ahi.
let elegida: AccionMenu | undefined;
function alCerrar() {
  const accion = elegida?.accion;
  elegida = undefined;
  if (accion) void nextTick().then(accion);
}
</script>

<template>
  <DropdownMenuRoot :modal="false">
    <DropdownMenuTrigger as-child><slot /></DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent class="flotante" align="end" :side-offset="4" @close-auto-focus="alCerrar">
        <DropdownMenuLabel v-if="titulo" class="titulo">{{ titulo }}</DropdownMenuLabel>
        <template v-for="a in acciones" :key="a.label">
          <DropdownMenuSeparator v-if="a.peligro" class="separador" />
          <DropdownMenuItem class="opcion" :class="{ peligro: a.peligro }" :disabled="a.disabled" @select="elegida = a">
            <component :is="a.icono" :size="18" aria-hidden="true" />
            <span>{{ a.label }}</span>
          </DropdownMenuItem>
        </template>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>

<style scoped>
.titulo {
  padding: 8px 12px;
  color: var(--tenue);
}

.separador {
  height: 1px;
  margin: 4px 0;
  background: var(--borde);
}

.peligro {
  color: var(--rojo);
}

.peligro[data-highlighted] {
  background: var(--rojo-fondo);
}
</style>
