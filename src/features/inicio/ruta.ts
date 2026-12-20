import { EstadoProximoMantenimiento } from '../../api/generated/model/estadoProximoMantenimiento';
import type { ProximoMantenimiento } from '../../api/generated/model/proximoMantenimiento';

/**
 * Los avisos sobre una ruta vista de costado: "hoy" al medio, lo vencido atras (izquierda) y lo proximo adelante
 * (derecha). Cada lado tiene tres postes, segun cuanto se paso o cuanto falta, con las patentes apiladas.
 * El lado es el estado que calcula la API; la distancia es solo orientativa (junta kilometros y dias).
 */
export interface Poste {
  /** Lugar en la ruta, de 0 a 6. El 3 es "hoy" y queda libre. */
  lugar: number;
  vencido: boolean;
  placas: { vehiculoId: number; patente: string }[];
  /** Vehiculos del mismo poste que no entran. */
  ocultos: number;
}

/** Anticipacion por defecto con la que la API avisa: hasta donde llega la ruta para cada lado. */
const KILOMETROS = 1000;
const DIAS = 30;
const TRAMOS = 3;
const MAXIMO_POR_POSTE = 3;
export const HOY = TRAMOS;

export function plantarPostes(avisos: ProximoMantenimiento[]): Poste[] {
  const postes = new Map<number, Poste>();
  const vistos = new Set<number>();
  for (const aviso of avisos) {
    // La API los ordena por urgencia: de cada vehiculo se muestra el primero.
    if (vistos.has(aviso.vehiculoId)) continue;
    vistos.add(aviso.vehiculoId);

    const vencido = aviso.estado === EstadoProximoMantenimiento.Vencido;
    const restantes = [
      ...(aviso.kilometrosRestantes != null ? [aviso.kilometrosRestantes / KILOMETROS] : []),
      ...(aviso.diasRestantes != null ? [aviso.diasRestantes / DIAS] : []),
    ];
    // Manda la medida mas urgente: la que mas se paso o la que menos falta.
    const distancia = restantes.length ? Math.abs(Math.min(...restantes)) : 0;
    const tramo = Math.min(TRAMOS - 1, Math.floor(distancia * TRAMOS));
    const lugar = HOY + (vencido ? -1 : 1) * (tramo + 1);

    const poste = postes.get(lugar) ?? { lugar, vencido, placas: [], ocultos: 0 };
    postes.set(lugar, poste);
    if (poste.placas.length < MAXIMO_POR_POSTE)
      poste.placas.push({ vehiculoId: aviso.vehiculoId, patente: aviso.vehiculo });
    else poste.ocultos++;
  }
  return [...postes.values()].sort((a, b) => a.lugar - b.lugar);
}
