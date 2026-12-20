<script setup lang="ts">
import IconCheck from '@tabler/icons-vue/icons/IconCheck';
import IconChevronDown from '@tabler/icons-vue/icons/IconChevronDown';
import {
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectViewport,
} from 'reka-ui';
import { computed } from 'vue';

/** Lista desplegable de opciones fijas, sin etiqueta ni mensajes: para un formulario, usar `Selector`. */
defineOptions({ inheritAttrs: false });
const props = defineProps<{ modelValue: string | null; opciones: { value: string; label: string }[] }>();
const emit = defineEmits<{ 'update:modelValue': [valor: string | null]; salir: [] }>();

const elegida = computed(() => props.opciones.find((o) => o.value === props.modelValue)?.label);
</script>

<template>
  <SelectRoot
    :model-value="modelValue"
    @update:model-value="(v) => emit('update:modelValue', v as string | null)"
    @update:open="(abierto) => !abierto && emit('salir')"
  >
    <SelectTrigger v-bind="$attrs" class="control desplegable">
      <span class="valor">{{ elegida }}</span>
      <IconChevronDown :size="18" aria-hidden="true" />
    </SelectTrigger>
    <SelectPortal>
      <SelectContent class="flotante del-ancho-del-campo" position="popper" :side-offset="4">
        <SelectViewport>
          <SelectItem v-for="o in opciones" :key="o.value" :value="o.value" class="opcion">
            <SelectItemText>{{ o.label }}</SelectItemText>
            <SelectItemIndicator class="tilde"><IconCheck :size="18" aria-hidden="true" /></SelectItemIndicator>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>

<style scoped>
.desplegable {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;
}

.desplegable svg {
  flex: none;
  color: var(--tenue);
}

.valor {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tilde {
  display: inline-flex;
  margin-left: auto;
}
</style>
