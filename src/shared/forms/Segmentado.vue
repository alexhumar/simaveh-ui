<script setup lang="ts" generic="T extends string">
import { useId } from 'vue';

/** Eleccion entre pocas opciones, todas a la vista. Son radios nativos: se recorren con las flechas. */
defineProps<{ modelValue: T; opciones: { value: T; label: string }[]; etiqueta: string; error?: string }>();
const emit = defineEmits<{ 'update:modelValue': [valor: T]; salir: [] }>();
const name = useId();
</script>

<template>
  <div role="radiogroup" :aria-label="etiqueta" class="segmentado">
    <label v-for="o in opciones" :key="o.value">
      <input
        type="radio"
        :name="name"
        :value="o.value"
        :checked="o.value === modelValue"
        @change="emit('update:modelValue', o.value)"
        @blur="emit('salir')"
      />
      <span>{{ o.label }}</span>
    </label>
  </div>
</template>

<style scoped>
.segmentado {
  display: flex;
  overflow: hidden;
  border: 1px solid var(--borde-control);
  border-radius: var(--radio-control);
}

label {
  position: relative;
  flex: 1;
}

label + label {
  border-left: 1px solid var(--borde-control);
}

input {
  appearance: none;
  position: absolute;
  inset: 0;
  margin: 0;
  cursor: pointer;
}

input:focus-visible {
  outline-offset: -3px;
}

span {
  display: grid;
  place-items: center;
  height: 100%;
  min-height: 36px;
  padding: 4px 12px;
  line-height: 1.2;
  text-align: center;
}

input:hover + span {
  background: var(--accion-suave);
}

input:checked + span {
  background: var(--accion);
  color: #fff;
  font-weight: 600;
}

input:checked:focus-visible {
  outline-color: var(--amarillo-vial);
}
</style>
