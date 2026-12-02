import { createContext, useContext } from 'react';
import type { EntitySet } from '../api/generated/entities';
import type { Cuenta } from '../api/generated/model';
import { ENTITIES, puedeEscribir } from '../entities/registry';

export interface AuthContextValue {
  /** Cuenta de la sesion, o null si no hay sesion. */
  cuenta: Cuenta | null;
  /** Validando el token guardado al iniciar la aplicacion. */
  cargando: boolean;
  login: (usuario: string, password: string) => Promise<void>;
  logout: () => void;
  /** Vuelve a leer la cuenta (ej. despues de cambiar la contrasena). */
  refrescarCuenta: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth requiere AuthProvider.');
  return value;
}

export const ROL_ADMINISTRADOR = 'Administrador';

/** Roles de la cuenta actual y permisos derivados del contrato (x-simaveh-roles). */
export function usePermisos() {
  const { cuenta } = useAuth();
  const roles: string[] = cuenta?.roles ?? [];
  return {
    roles,
    esAdmin: roles.includes(ROL_ADMINISTRADOR),
    puedeEscribir: (set: EntitySet) => puedeEscribir(ENTITIES[set], roles),
  };
}
