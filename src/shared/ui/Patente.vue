<script setup lang="ts">
import { computed } from 'vue';
import { formatearPatente } from '../../lib/patente';

/**
 * Patente como una placa Mercosur: fondo blanco, franja azul y caracteres negros, igual en modo claro y oscuro (las
 * placas reales no cambian de color).
 */
const props = defineProps<{ valor: string; grande?: boolean }>();
const texto = computed(() => formatearPatente(props.valor));
</script>

<template>
  <span class="patente" :class="{ grande }">
    <span class="franja" aria-hidden="true"></span>
    <span class="texto">{{ texto }}</span>
  </span>
</template>

<style scoped>
.patente {
  display: inline-flex;
  flex-direction: column;
  vertical-align: middle;
  overflow: hidden;
  border: 1.5px solid #000;
  border-radius: 4px;
  background: #fff;
  color: #000;
  font-family: 'Barlow', sans-serif;
  line-height: 1.1;
}

.franja {
  height: 4px;
  background: #039;
}

.texto {
  padding: 1px 6px 2px;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  white-space: nowrap;
}

.grande {
  border-width: 2px;
  border-radius: 7px;
}

.grande .franja {
  height: 8px;
}

.grande .texto {
  padding: 3px 16px 5px;
  font-size: 2rem;
}
</style>
