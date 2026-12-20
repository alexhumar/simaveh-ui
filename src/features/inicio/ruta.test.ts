import { describe, expect, it } from 'vitest';
import { EstadoProximoMantenimiento as Estado } from '../../api/generated/model/estadoProximoMantenimiento';
import type { ProximoMantenimiento } from '../../api/generated/model/proximoMantenimiento';
import { plantarPostes } from './ruta';

const aviso = (vehiculoId: number, estado: Estado, km: number | null, dias: number | null = null) =>
  ({
    vehiculoId,
    vehiculo: `AA00${vehiculoId}BB`,
    estado,
    kilometrosRestantes: km,
    diasRestantes: dias,
  }) as ProximoMantenimiento;
const lugares = (...avisos: ProximoMantenimiento[]) => plantarPostes(avisos).map((p) => p.lugar);

describe('plantarPostes', () => {
  it('vencidos a la izquierda de hoy, mas lejos cuanto mas se pasaron', () => {
    expect(lugares(aviso(1, Estado.Vencido, -50))).toEqual([2]);
    expect(lugares(aviso(1, Estado.Vencido, -500))).toEqual([1]);
    expect(lugares(aviso(1, Estado.Vencido, -9000))).toEqual([0]);
  });

  it('proximos a la derecha, mas lejos cuanto mas falta', () => {
    expect(lugares(aviso(1, Estado.Proximo, 0))).toEqual([4]);
    expect(lugares(aviso(1, Estado.Proximo, null, 15))).toEqual([5]);
    expect(lugares(aviso(1, Estado.Proximo, 1000))).toEqual([6]);
  });

  it('con kilometros y dias manda lo mas urgente', () => {
    expect(lugares(aviso(1, Estado.Proximo, 900, 2))).toEqual([4]);
    expect(lugares(aviso(1, Estado.Vencido, 5000, -29))).toEqual([0]);
  });

  it('el lado sale del estado de la API aunque los numeros digan otra cosa', () => {
    expect(lugares(aviso(1, Estado.Vencido, 0))).toEqual([2]);
  });

  it('muestra una vez cada vehiculo, por su aviso mas urgente', () => {
    expect(lugares(aviso(1, Estado.Vencido, -50), aviso(1, Estado.Proximo, 800))).toEqual([2]);
  });

  it('apila hasta tres patentes por poste y cuenta las demas', () => {
    const [poste] = plantarPostes([1, 2, 3, 4, 5].map((id) => aviso(id, Estado.Proximo, 10)));
    expect(poste?.placas).toHaveLength(3);
    expect(poste?.ocultos).toBe(2);
  });
});
