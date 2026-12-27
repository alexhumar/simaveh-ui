import { describe, expect, it, vi } from 'vitest';
import type { RespuestaLogin } from '../../api/generated/model/respuestaLogin';
import { type DependenciasRenovador, crearRenovador } from './renovador';
import type { SesionGuardada } from './session';

const EN_UNA_HORA = () => new Date(Date.now() + 3_600_000).toISOString();
const HACE_UN_MINUTO = () => new Date(Date.now() - 60_000).toISOString();

function sesion(token: string, expiraEn = EN_UNA_HORA()): SesionGuardada {
  return { token, expiraEn, tokenRefresco: `r-${token}`, tokenRefrescoExpiraEn: EN_UNA_HORA(), cuentaId: 1 };
}

function respuesta(token: string): RespuestaLogin {
  return {
    token,
    expiraEn: EN_UNA_HORA(),
    tokenRefresco: `r-${token}`,
    tokenRefrescoExpiraEn: EN_UNA_HORA(),
    cuenta: { id: 1, usuario: 'admin', roles: [], bloqueada: false, debeCambiarPassword: false },
  };
}

/** Almacenamiento en memoria y una API falsa que emite t1, t2, ... */
function escenario(inicial: SesionGuardada | null, refrescar?: DependenciasRenovador['refrescar']) {
  let guardada = inicial;
  let emitidos = 0;
  const dep = {
    leer: vi.fn(() => guardada),
    guardar: vi.fn((s: SesionGuardada) => (guardada = s)),
    refrescar: vi.fn(refrescar ?? (async () => respuesta(`t${++emitidos}`))),
    invalidar: vi.fn(() => (guardada = null)),
    esRechazo: (error: unknown) => error === 'rechazo',
    candado: vi.fn((accion: () => Promise<unknown>) => accion()),
  };
  // El candado falso solo ejecuta la accion: su tipo generico no se puede expresar con vi.fn.
  return { dep, renovador: crearRenovador(dep as unknown as DependenciasRenovador), guardada: () => guardada };
}

describe('crearRenovador', () => {
  it('con el token de acceso vigente, no renueva', async () => {
    const { dep, renovador } = escenario(sesion('a'));

    await expect(renovador.tokenParaPedido()).resolves.toBe('a');
    expect(dep.refrescar).not.toHaveBeenCalled();
  });

  it('sin sesion no hay token', async () => {
    const { renovador } = escenario(null);

    await expect(renovador.tokenParaPedido()).resolves.toBeNull();
  });

  it('con el token de acceso vencido, renueva antes del pedido y guarda la sesion nueva', async () => {
    const { dep, renovador, guardada } = escenario(sesion('a', HACE_UN_MINUTO()));

    await expect(renovador.tokenParaPedido()).resolves.toBe('t1');
    expect(dep.refrescar).toHaveBeenCalledWith('r-a');
    expect(guardada()?.tokenRefresco).toBe('r-t1');
    expect(dep.candado).toHaveBeenCalledOnce();
  });

  it('varios pedidos a la vez comparten una sola renovacion (el refresco se canjea una vez)', async () => {
    const { dep, renovador } = escenario(sesion('a', HACE_UN_MINUTO()));

    const tokens = await Promise.all([renovador.tokenParaPedido(), renovador.renovar('a'), renovador.renovar('a')]);

    expect(tokens).toEqual(['t1', 't1', 't1']);
    expect(dep.refrescar).toHaveBeenCalledOnce();
  });

  it('si otra pestaña ya renovo, usa ese token sin refrescar', async () => {
    const { dep, renovador } = escenario(sesion('b'));

    await expect(renovador.renovar('a')).resolves.toBe('b');
    expect(dep.refrescar).not.toHaveBeenCalled();
  });

  it('si la API rechaza el token vigente, renueva', async () => {
    const { renovador } = escenario(sesion('a'));

    await expect(renovador.renovar('a')).resolves.toBe('t1');
  });

  it('si la API rechaza el refresco, la sesion termina', async () => {
    const { dep, renovador } = escenario(sesion('a'), () => Promise.reject('rechazo'));

    await expect(renovador.renovar('a')).resolves.toBeNull();
    expect(dep.invalidar).toHaveBeenCalledOnce();
  });

  it('un corte de red no cierra la sesion: el error llega al pedido', async () => {
    const { dep, renovador, guardada } = escenario(sesion('a'), () => Promise.reject(new Error('sin red')));

    await expect(renovador.renovar('a')).rejects.toThrow('sin red');
    expect(dep.invalidar).not.toHaveBeenCalled();
    expect(guardada()?.token).toBe('a');
    // La proxima vez vuelve a intentar.
    dep.refrescar.mockResolvedValueOnce(respuesta('t9'));
    await expect(renovador.renovar('a')).resolves.toBe('t9');
  });
});
