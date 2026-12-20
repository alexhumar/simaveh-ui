<script setup lang="ts">
import { format, parseISO } from 'date-fns';
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { useListProximosMantenimientos } from '../../api/generated/endpoints/proximos-mantenimientos/proximos-mantenimientos';
import { EstadoProximoMantenimiento } from '../../api/generated/model/estadoProximoMantenimiento';
import { entityPath } from '../../entities/registry';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import GloboAyuda from '../../shared/ui/GloboAyuda.vue';
import IndicadorCarga from '../../shared/ui/IndicadorCarga.vue';
import InsigniaEstado from '../../shared/ui/InsigniaEstado.vue';
import PlacaPatente from '../../shared/ui/PlacaPatente.vue';
import RutaMantenimientos from './RutaMantenimientos.vue';

/**
 * Repuestos vencidos o por vencer de los vehiculos de la cuenta (el administrador ve los de todos).
 * La API los calcula y los ordena por urgencia; aca solo se muestran los vencidos y los proximos.
 */
const { data, error, isPending } = useListProximosMantenimientos();

const avisos = computed(() => (data.value ?? []).filter((p) => p.estado !== EstadoProximoMantenimiento.AlDia));
const esVencido = (estado: EstadoProximoMantenimiento) => estado === EstadoProximoMantenimiento.Vencido;

const resumen = computed(() => {
  const vencidos = avisos.value.filter((p) => esVencido(p.estado)).length;
  const proximos = avisos.value.length - vencidos;
  return `${plural(vencidos, 'vencido', 'vencidos')} · ${plural(proximos, 'próximo', 'próximos')}`;
});

const filas = computed(() =>
  avisos.value.map((a) => ({
    ...a,
    vencido: esVencido(a.estado),
    rutaRepuesto: entityPath('Repuestos', a.repuestoId),
    rutaVehiculo: entityPath('Automoviles', a.vehiculoId),
    kilometros: a.kilometrosRestantes != null ? textoKilometros(a.kilometrosRestantes) : null,
    dias: a.diasRestantes != null ? textoDias(a.diasRestantes) : null,
    // parseISO: una fecha sin hora se toma en la zona local (new Date la tomaria en UTC y mostraria el dia anterior).
    fecha: a.fechaVencimiento ? format(parseISO(a.fechaVencimiento), 'dd/MM/yyyy') : null,
  })),
);

const numero = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 });

function plural(n: number, singular: string, varios: string) {
  return `${n} ${n === 1 ? singular : varios}`;
}

function textoKilometros(restantes: number) {
  if (restantes > 0) return `Faltan ${numero.format(restantes)} km`;
  if (restantes === 0) return 'Llegó al kilometraje';
  return `Excedido en ${numero.format(-restantes)} km`;
}

function textoDias(restantes: number) {
  if (restantes === 0) return 'Vence hoy';
  if (restantes === 1) return 'Vence mañana';
  if (restantes > 1) return `Vence en ${restantes} días`;
  return restantes === -1 ? 'Venció ayer' : `Venció hace ${-restantes} días`;
}
</script>

<template>
  <section class="superficie proximos">
    <div class="fila-extremos margen">
      <h3>Próximos mantenimientos</h3>
      <span v-if="avisos.length > 0" class="tenue">{{ resumen }}</span>
    </div>
    <IndicadorCarga v-if="isPending" />
    <ErrorApi
      v-else-if="error"
      class="margen"
      :error="error"
      titulo="No se pudieron calcular los próximos mantenimientos"
    />
    <template v-else>
      <p v-if="avisos.length === 0" class="margen">Todo al día 👍</p>
      <RutaMantenimientos :avisos="avisos" />
      <div v-if="avisos.length > 0" class="desplazable">
        <table class="tabla">
          <thead>
            <tr>
              <th scope="col">Estado</th>
              <th scope="col">Repuesto</th>
              <th scope="col">Vehículo</th>
              <th scope="col">Vencimiento</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="f in filas" :key="`${f.vehiculoId}-${f.repuestoId}`">
              <td>
                <InsigniaEstado :color="f.vencido ? 'rojo' : 'amarillo'">{{
                  f.vencido ? 'Vencido' : 'Próximo'
                }}</InsigniaEstado>
              </td>
              <td>
                <RouterLink :to="f.rutaRepuesto">
                  {{ f.targetMantenimiento ?? f.repuesto }}
                </RouterLink>
                <div class="detalle">
                  <span v-if="f.targetMantenimiento" class="tenue chico">{{ f.repuesto }}</span>
                  <GloboAyuda
                    v-if="f.sinHistorial"
                    texto="No hay un reemplazo registrado: se calcula desde 0 km y el año de fabricación del vehículo."
                  >
                    <InsigniaEstado borde tabindex="0">Sin historial</InsigniaEstado>
                  </GloboAyuda>
                </div>
              </td>
              <td>
                <RouterLink :to="f.rutaVehiculo" class="vehiculo" :aria-label="`Automóvil ${f.vehiculo}`">
                  <PlacaPatente :valor="f.vehiculo" />
                </RouterLink>
              </td>
              <td>
                <div v-if="f.kilometros">{{ f.kilometros }}</div>
                <div v-if="f.dias">
                  {{ f.dias }} <span v-if="f.fecha" class="tenue chico">({{ f.fecha }})</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </section>
</template>

<style scoped>
/* La ruta y la tabla cruzan el bloque de borde a borde. */
.proximos {
  overflow: hidden;
  padding-inline: 0;
  padding-bottom: 8px;
}

.margen {
  margin-inline: 24px;
}

.desplazable {
  max-height: 480px;
  overflow: auto;
}

/* El encabezado queda a la vista al desplazar la tabla (el borde de una celda fija no se dibuja con `collapse`). */
.desplazable th {
  position: sticky;
  top: 0;
  z-index: 1;
  background: var(--superficie);
  border-bottom: 0;
  box-shadow: inset 0 -2px var(--borde);
}

.tabla :is(th, td):first-child {
  padding-left: 24px;
}

.detalle {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
}

.vehiculo {
  text-decoration: none;
}

@media (max-width: 767.98px) {
  .margen {
    margin-inline: 16px;
  }
}
</style>
