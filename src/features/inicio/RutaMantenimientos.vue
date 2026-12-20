<script setup lang="ts">
import { computed, onMounted, useTemplateRef } from 'vue';
import { RouterLink } from 'vue-router';
import type { ProximoMantenimiento } from '../../api/generated/model/proximoMantenimiento';
import { entityPath } from '../../entities/registry';
import PlacaPatente from '../../shared/ui/PlacaPatente.vue';
import { HOY, plantarPostes } from './ruta';

/**
 * Los vehiculos con avisos, sobre una ruta (ver `ruta.ts`). Es un resumen visual: para lectores de pantalla y teclado,
 * lo mismo esta completo en la tabla de abajo.
 */
const props = defineProps<{ avisos: ProximoMantenimiento[] }>();
const postes = computed(() =>
  plantarPostes(props.avisos).map((p) => ({
    ...p,
    placas: p.placas.map((v) => ({ ...v, ruta: entityPath('Automoviles', v.vehiculoId) })),
  })),
);

// Si la ruta no entra (celular), se abre con el auto en el medio y se desliza hacia los dos lados.
const vista = useTemplateRef('vista');
onMounted(() => {
  const v = vista.value;
  if (v) v.scrollLeft = (v.scrollWidth - v.clientWidth) / 2;
});
</script>

<template>
  <div ref="vista" class="vista" aria-hidden="true">
    <div class="ruta">
      <div v-for="p in postes" :key="p.lugar" class="poste" :style="{ gridColumn: p.lugar + 1 }">
        <span class="senal" :class="p.vencido ? 'vencido' : 'proximo'"><span>!</span></span>
        <RouterLink v-for="v in p.placas" :key="v.vehiculoId" :to="v.ruta" tabindex="-1">
          <PlacaPatente :valor="v.patente" />
        </RouterLink>
        <span v-if="p.ocultos" class="ocultos">y {{ p.ocultos }} más</span>
      </div>
      <div class="auto" :style="{ gridColumn: HOY + 1 }">
        <svg viewBox="0 0 120 46" width="108" height="41">
          <path
            d="M6 33v-9c0-3 2-5 5-5.5L27 16 41 5.5C43 4 45 3.5 48 3.5h25c3 0 5 .7 7 2.2L95 16l14 2.5c3.5.6 5.5 3 5.5 6.5v8z"
            fill="var(--cartel)"
          />
          <path d="M34.5 16 45 8.2h13V16zM62 8.2h11c1.5 0 2.8.4 4 1.3L86 16H62z" fill="#dcebf1" />
          <path d="M110 21h4.5v4H110z" fill="#f2b705" />
          <g fill="#14191c" stroke="#b9c3c7" stroke-width="3">
            <circle cx="30" cy="34" r="8.5" />
            <circle cx="91" cy="34" r="8.5" />
          </g>
        </svg>
      </div>
      <div class="asfalto">
        <span>Vencidos</span>
        <span>Hoy</span>
        <span>Próximos</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.vista {
  overflow-x: auto;
}

.ruta {
  display: grid;
  grid-template-columns: repeat(7, minmax(92px, 1fr));
  align-items: end;
  min-width: 644px;
}

.poste,
.auto {
  grid-row: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.poste {
  position: relative;
  gap: 4px;
  padding: 20px 0 18px;
}

/* El caño: detras de la señal y de las patentes, hasta la banquina. */
.poste::before {
  content: '';
  position: absolute;
  top: 40px;
  bottom: 0;
  width: 6px;
  background: light-dark(#98a4a8, #5c6a72);
}

.poste > * {
  position: relative;
}

/* Como en la calle: octogono rojo de detencion, rombo amarillo de prevencion. */
.senal {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1;
}

.vencido {
  background: #b3261e;
  color: #fff;
  clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%);
}

.proximo {
  scale: 0.8;
  rotate: 45deg;
  border: 2px solid #14191c;
  border-radius: 5px;
  background: var(--amarillo-vial);
  color: #14191c;
}

.proximo span {
  rotate: -45deg;
}

.ocultos {
  padding: 1px 8px;
  border-radius: 4px;
  background: var(--gris-fondo);
  font-size: 0.875rem;
}

.auto {
  z-index: 1;
  margin-bottom: -11px;
}

.asfalto {
  grid-column: 1 / -1;
  grid-row: 2;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: end;
  height: 84px;
  padding: 0 24px 8px;
  background:
    repeating-linear-gradient(90deg, var(--amarillo-vial) 0 36px, transparent 36px 64px) center 38px / 100% 4px
      no-repeat,
    linear-gradient(#fff, #fff) center 8px / 100% 2px no-repeat,
    var(--asfalto);
  color: #fff;
  font-family: var(--condensada);
  font-size: 1.375rem;
  font-weight: 600;
  line-height: 1;
}

.asfalto span:last-child {
  text-align: right;
}
</style>
