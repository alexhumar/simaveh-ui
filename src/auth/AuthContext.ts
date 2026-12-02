import { createContext, useContext } from 'react';
import type { EntitySet } from '../api/generated/entities';
import { CuentaRolesItem, type Cuenta, type RespuestaLogin } from '../api/generated/model';
import { ENTITIES, puedeEscribir } from '../entities/registry';

export interface AuthContextValue {
  /** Cuenta de la sesion, o null si no hay sesion. */
  cuenta: Cuenta | null;
  /** Validando el token guardado al iniciar la aplicacion. */
  cargando: boolean;
  login: (usuario: string, password: string) => Promise<void>;
  logout: () => void;
  /**
   * Reemplaza la sesion por una nueva emitida por la API (ej. al cambiar la contrasena, que invalida el token
   * anterior). No vacia la cache: es la misma cuenta.
   */
  actualizarSesion: (respuesta: RespuestaLogin) => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth requiere AuthProvider.');
  return value;
}

/** Roles de la cuenta actual y permisos derivados del contrato (x-simaveh-roles). */
export function usePermisos() {
  const { cuenta } = useAuth();
  const roles: string[] = cuenta?.roles ?? [];
  return {
    roles,
    // El nombre del rol sale del contrato (enum generado por orval), no se escribe a mano.
    esAdmin: roles.includes(CuentaRolesItem.Administrador),
    puedeEscribir: (set: EntitySet) => puedeEscribir(ENTITIES[set], roles),
  };
}
