<script setup lang="ts">
import { computed, useId } from 'vue';

/**
 * Marco de un campo: etiqueta arriba, control, y debajo la ayuda o el error. Los controles de esta carpeta ya lo
 * incluyen. El slot recibe los atributos que enlazan el control con su etiqueta y su mensaje.
 */
const props = defineProps<{ etiqueta?: string; requerido?: boolean; ayuda?: string; error?: string }>();

const id = useId();
const mensaje = computed(() => props.error ?? props.ayuda);
const atributos = computed(() => ({
  id,
  'aria-labelledby': props.etiqueta ? `${id}-etiqueta` : undefined,
  'aria-describedby': mensaje.value ? `${id}-mensaje` : undefined,
  'aria-invalid': props.error ? (true as const) : undefined,
  'aria-required': props.requerido || undefined,
}));
</script>

<template>
  <div class="campo">
    <label v-if="etiqueta" :id="`${id}-etiqueta`" :for="id">
      {{ etiqueta }}<span v-if="requerido" class="marca" aria-hidden="true"> *</span>
    </label>
    <slot :atributos="atributos" />
    <p v-if="mensaje" :id="`${id}-mensaje`" :class="error ? 'campo-error' : 'ayuda'">{{ mensaje }}</p>
  </div>
</template>

<style scoped>
.campo {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

label {
  font-weight: 500;
}

.marca {
  color: var(--rojo);
}

.campo-error,
.ayuda {
  font-size: 0.875rem;
  line-height: 1.35;
}

.campo-error {
  color: var(--rojo);
  font-weight: 500;
}

.ayuda {
  color: var(--tenue);
}
</style>
