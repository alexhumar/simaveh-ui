<script setup lang="ts">
import IconChevronLeft from '@tabler/icons-vue/icons/IconChevronLeft';
import IconChevronLeftPipe from '@tabler/icons-vue/icons/IconChevronLeftPipe';
import IconChevronRight from '@tabler/icons-vue/icons/IconChevronRight';
import IconChevronRightPipe from '@tabler/icons-vue/icons/IconChevronRightPipe';
import { computed, useId } from 'vue';
import ListaDesplegable from '../forms/ListaDesplegable.vue';
import BotonIcono from './BotonIcono.vue';

/**
 * Paginacion de una lista: rango visible con el total ("26 – 50 de 1.234") y botones. Con `tamanios` se elige cuantas
 * filas se ven y aparecen los botones a la primera y a la ultima pagina. Las paginas se cuentan desde 1.
 */
const props = defineProps<{
  etiqueta: string;
  total: number;
  pagina: number;
  tam: number;
  tamanios?: readonly string[];
}>();
const emit = defineEmits<{ 'update:pagina': [pagina: number]; 'update:tam': [tam: string] }>();

const idFilas = useId();
const numero = new Intl.NumberFormat('es-AR');
const ultima = computed(() => Math.max(1, Math.ceil(props.total / props.tam)));
const rango = computed(() => {
  if (props.total === 0) return '0 de 0';
  const desde = (props.pagina - 1) * props.tam + 1;
  const hasta = Math.min(desde + props.tam - 1, props.total);
  return `${numero.format(desde)} – ${numero.format(hasta)} de ${numero.format(props.total)}`;
});
const opciones = computed(() => (props.tamanios ?? []).map((t) => ({ value: t, label: t })));
</script>

<template>
  <div role="group" :aria-label="etiqueta" class="paginador">
    <div v-if="tamanios" class="filas">
      <span :id="idFilas">Filas por página</span>
      <ListaDesplegable
        class="tam"
        :model-value="String(tam)"
        :opciones="opciones"
        :aria-labelledby="idFilas"
        @update:model-value="(t) => t && emit('update:tam', t)"
      />
    </div>
    <span role="status">{{ rango }}</span>
    <div class="botones">
      <BotonIcono v-if="tamanios" etiqueta="Primera página" :disabled="pagina <= 1" @click="emit('update:pagina', 1)">
        <IconChevronLeftPipe :size="20" aria-hidden="true" />
      </BotonIcono>
      <BotonIcono etiqueta="Página anterior" :disabled="pagina <= 1" @click="emit('update:pagina', pagina - 1)">
        <IconChevronLeft :size="20" aria-hidden="true" />
      </BotonIcono>
      <BotonIcono etiqueta="Página siguiente" :disabled="pagina >= ultima" @click="emit('update:pagina', pagina + 1)">
        <IconChevronRight :size="20" aria-hidden="true" />
      </BotonIcono>
      <BotonIcono
        v-if="tamanios"
        etiqueta="Última página"
        :disabled="pagina >= ultima"
        @click="emit('update:pagina', ultima)"
      >
        <IconChevronRightPipe :size="20" aria-hidden="true" />
      </BotonIcono>
    </div>
  </div>
</template>

<style scoped>
.paginador {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px 20px;
  color: var(--tenue);
}

.filas {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tam {
  width: 84px;
}

.botones {
  display: flex;
}
</style>
