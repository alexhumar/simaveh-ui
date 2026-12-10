import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { MatCard } from '@angular/material/card';
import { MatTooltip } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { format, parseISO } from 'date-fns';
import { injectListProximosMantenimientos } from '../../api/generated/endpoints/proximos-mantenimientos/proximos-mantenimientos';
import { EstadoProximoMantenimiento } from '../../api/generated/model/estadoProximoMantenimiento';
import type { ColorEstado } from '../../components/alert';
import { Badge } from '../../components/badge';
import { Patente } from '../../components/patente';
import { ApiErrorAlert, PageLoader } from '../../components/query-state';
import { entityPath } from '../../entities/registry';

const kilometros = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 });

const ESTADOS: Partial<Record<EstadoProximoMantenimiento, { texto: string; color: ColorEstado }>> = {
  [EstadoProximoMantenimiento.Vencido]: { texto: 'Vencido', color: 'red' },
  [EstadoProximoMantenimiento.Proximo]: { texto: 'Próximo', color: 'yellow' },
};

/**
 * Repuestos vencidos o por vencer de los vehiculos de la cuenta (el administrador ve los de todos).
 * La API los calcula y los ordena por urgencia; aca solo se muestran los vencidos y los proximos.
 */
@Component({
  selector: 'app-proximos-mantenimientos-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatCard, MatTooltip, RouterLink, Badge, Patente, ApiErrorAlert, PageLoader],
  template: `
    <mat-card class="tarjeta">
      <div class="group-between encabezado">
        <h4>Próximos mantenimientos</h4>
        @if (avisos().length > 0) {
          <span class="tenue texto-chico">{{ resumen() }}</span>
        }
      </div>
      @if (consulta.isPending()) {
        <app-page-loader />
      } @else if (consulta.error(); as error) {
        <app-api-error-alert [error]="error" title="No se pudieron calcular los próximos mantenimientos" />
      } @else if (avisos().length === 0) {
        <div class="tenue">Todo al día 👍</div>
      } @else {
        <div class="desplazable">
          <table class="tabla rayada">
            <thead>
              <tr>
                <th>Estado</th>
                <th>Repuesto</th>
                <th>Vehículo</th>
                <th>Vencimiento</th>
              </tr>
            </thead>
            <tbody>
              @for (a of avisos(); track a.vehiculoId + '-' + a.repuestoId) {
                <tr>
                  <td>
                    @if (estados[a.estado]; as estado) {
                      <app-badge [color]="estado.color">{{ estado.texto }}</app-badge>
                    }
                  </td>
                  <td>
                    <a [routerLink]="rutaRepuesto(a.repuestoId)">{{ a.targetMantenimiento ?? a.repuesto }}</a>
                    <div class="detalle">
                      @if (a.targetMantenimiento) {
                        <span class="tenue texto-xs">{{ a.repuesto }}</span>
                      }
                      @if (a.sinHistorial) {
                        <app-badge
                          size="xs"
                          variant="outline"
                          color="gray"
                          matTooltip="No hay un reemplazo registrado: se calcula desde 0 km y el año de fabricación del vehículo."
                        >
                          Sin historial
                        </app-badge>
                      }
                    </div>
                  </td>
                  <td>
                    <a [routerLink]="rutaVehiculo(a.vehiculoId)" [attr.aria-label]="'Automóvil ' + a.vehiculo">
                      <app-patente [valor]="a.vehiculo" />
                    </a>
                  </td>
                  <td>
                    @if (a.kilometrosRestantes != null) {
                      <div>{{ textoKilometros(a.kilometrosRestantes) }}</div>
                    }
                    @if (a.diasRestantes != null) {
                      <div>
                        {{ textoDias(a.diasRestantes) }}
                        @if (a.fechaVencimiento) {
                          <span class="tenue texto-xs">({{ fecha(a.fechaVencimiento) }})</span>
                        }
                      </div>
                    }
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </mat-card>
  `,
  styles: `
    .tarjeta {
      padding: 16px;
    }
    .encabezado {
      margin-bottom: 12px;
    }
    .desplazable {
      max-height: 440px;
      overflow: auto;
    }
    table {
      min-width: 560px;
    }
    td {
      vertical-align: top;
    }
    .detalle {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }
  `,
})
export class ProximosMantenimientosCard {
  protected readonly consulta = injectListProximosMantenimientos();
  protected readonly estados = ESTADOS;
  protected readonly avisos = computed(() =>
    (this.consulta.data() ?? []).filter((p) => p.estado !== EstadoProximoMantenimiento.AlDia),
  );
  protected readonly resumen = computed(() => {
    const vencidos = this.avisos().filter((p) => p.estado === EstadoProximoMantenimiento.Vencido).length;
    const proximos = this.avisos().length - vencidos;
    return `${plural(vencidos, 'vencido', 'vencidos')} · ${plural(proximos, 'próximo', 'próximos')}`;
  });

  protected rutaRepuesto = (id: number) => entityPath('Repuestos', id);
  protected rutaVehiculo = (id: number) => entityPath('Automoviles', id);
  // parseISO: una fecha sin hora se toma en la zona local (new Date la tomaria en UTC y mostraria el dia anterior).
  protected fecha = (iso: string) => format(parseISO(iso), 'dd/MM/yyyy');
  protected textoKilometros = textoKilometros;
  protected textoDias = textoDias;
}

function plural(n: number, singular: string, varios: string) {
  return `${n} ${n === 1 ? singular : varios}`;
}

function textoKilometros(restantes: number) {
  if (restantes > 0) return `Faltan ${kilometros.format(restantes)} km`;
  if (restantes === 0) return 'Llegó al kilometraje';
  return `Excedido en ${kilometros.format(-restantes)} km`;
}

function textoDias(restantes: number) {
  if (restantes === 0) return 'Vence hoy';
  if (restantes === 1) return 'Vence mañana';
  if (restantes > 1) return `Vence en ${restantes} días`;
  return restantes === -1 ? 'Venció ayer' : `Venció hace ${-restantes} días`;
}
