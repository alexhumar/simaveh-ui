import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { MatCard } from '@angular/material/card';
import { MatTooltip } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { format, parseISO } from 'date-fns';
import { injectListProximosMantenimientos } from '../../../api/generated/endpoints/proximos-mantenimientos/proximos-mantenimientos';
import { EstadoProximoMantenimiento } from '../../../api/generated/model/estadoProximoMantenimiento';
import type { ColorEstado } from '../../../shared/ui/alert/alert';
import { Badge } from '../../../shared/ui/badge/badge';
import { Patente } from '../../../shared/ui/patente/patente';
import { ApiErrorAlert } from '../../../shared/ui/api-error-alert/api-error-alert';
import { PageLoader } from '../../../shared/ui/page-loader/page-loader';
import { entityPath } from '../../../entities/registry';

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
  templateUrl: './proximos-mantenimientos-card.html',
  styleUrl: './proximos-mantenimientos-card.css',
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
