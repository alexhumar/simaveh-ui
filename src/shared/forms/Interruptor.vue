<script setup lang="ts">
/** Si / no. Es un checkbox nativo con rol `switch`. */
defineProps<{ modelValue: boolean; etiqueta: string; error?: string }>();
const emit = defineEmits<{ 'update:modelValue': [valor: boolean]; salir: [] }>();
</script>

<template>
  <label class="interruptor">
    <input
      type="checkbox"
      role="switch"
      :checked="modelValue"
      @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
      @blur="emit('salir')"
    />
    {{ etiqueta }}
  </label>
</template>

<style scoped>
.interruptor {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  font-weight: 500;
  cursor: pointer;
}

input {
  appearance: none;
  flex: none;
  position: relative;
  width: 44px;
  height: 24px;
  margin: 0;
  border: 1px solid var(--borde-control);
  border-radius: 12px;
  background: var(--superficie);
  cursor: pointer;
  transition: background-color 0.12s;
}

input::before {
  content: '';
  position: absolute;
  top: 3px;
  left: 3px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--borde-control);
  transition: translate 0.12s;
}

input:checked {
  background: var(--accion);
  border-color: var(--accion);
}

input:checked::before {
  translate: 20px;
  background: #fff;
}
</style>
