<script lang="ts">
export interface Miga {
  label: string;
  /** Ruta de destino. Sin destino, la miga es solo texto. */
  to?: string;
}
</script>

<script setup lang="ts">
import { RouterLink } from 'vue-router';

/**
 * Encabezado comun de las pantallas: migas (hasta la pantalla actual, sin incluirla), titulo, descripcion y acciones.
 * El slot por defecto reemplaza el texto del titulo (ej. una patente).
 */
withDefaults(defineProps<{ titulo?: string; migas?: Miga[] }>(), { titulo: '', migas: () => [] });
defineSlots<{ default?(): unknown; descripcion?(): unknown; acciones?(): unknown }>();
</script>

<template>
  <div class="encabezado">
    <div>
      <nav v-if="migas.length" aria-label="Ubicación" class="migas">
        <template v-for="(m, i) in migas" :key="m.label">
          <span v-if="i > 0" aria-hidden="true">/</span>
          <RouterLink v-if="m.to" :to="m.to">{{ m.label }}</RouterLink>
          <span v-else>{{ m.label }}</span>
        </template>
      </nav>
      <h2>
        <slot>{{ titulo }}</slot>
      </h2>
      <slot name="descripcion" />
    </div>
    <div v-if="$slots.acciones" class="botones"><slot name="acciones" /></div>
  </div>
</template>

<style scoped>
.encabezado {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px 24px;
}

.migas {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
  margin-bottom: 4px;
  color: var(--tenue);
}

.botones {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
