<script setup lang="ts">
import { computed } from 'vue';
import type { EntitySet } from '../../api/generated/entities';
import { useAuth } from '../../core/auth/auth';
import EncabezadoPagina from '../../shared/ui/EncabezadoPagina.vue';
import CartelTotales from './CartelTotales.vue';
import ProximosMantenimientos from './ProximosMantenimientos.vue';

const DESTACADAS: EntitySet[] = [
  'Automoviles',
  'Mantenimientos',
  'ServiciosReparadores',
  'Reparadores',
  'Repuestos',
  'Marcas',
];

const { cuenta, permisos } = useAuth();
/** El rol Usuario ve solo lo que gestiona; el administrador, todas las destacadas. */
const visibles = computed(() => {
  const { esAdmin, puedeGestionar } = permisos.value;
  return DESTACADAS.filter((set) => esAdmin || puedeGestionar(set));
});
/** Sin persona vinculada no hay vehiculos propios (el layout ya lo avisa): no se muestran los avisos. */
const conAvisos = computed(() => permisos.value.esAdmin || cuenta.value?.usuarioId != null);
</script>

<template>
  <div class="pila">
    <EncabezadoPagina titulo="Inicio">
      <template #descripcion>
        <p class="tenue">Hola, {{ cuenta?.usuario }}.</p>
      </template>
    </EncabezadoPagina>
    <div class="inicio">
      <ProximosMantenimientos v-if="conAvisos" class="avisos" />
      <CartelTotales v-if="visibles.length" class="totales" :sets="visibles" />
    </div>
  </div>
</template>

<style scoped>
.inicio {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 20px;
}

.avisos {
  flex: 999 1 640px;
  min-width: 0;
}

.totales {
  flex: 1 1 280px;
  max-width: 420px;
}
</style>
