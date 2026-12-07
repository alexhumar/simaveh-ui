/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */

/**
 * Vencido: se alcanzo el kilometraje o la fecha de vencimiento. Proximo: faltan pocos kilometros o dias. AlDia: todavia falta.
 */
export type EstadoProximoMantenimiento = (typeof EstadoProximoMantenimiento)[keyof typeof EstadoProximoMantenimiento];

export const EstadoProximoMantenimiento = {
  Vencido: 'Vencido',
  Proximo: 'Proximo',
  AlDia: 'AlDia',
} as const;
