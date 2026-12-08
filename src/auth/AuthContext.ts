import { createContext, useContext, useMemo } from 'react';
import type { EntitySet } from '../api/generated/entities';
import type { Cuenta } from '../api/generated/model/cuenta';
import { CuentaRolesItem } from '../api/generated/model/cuentaRolesItem';
import type { RespuestaLogin } from '../api/generated/model/respuestaLogin';
import { ENTITIES, altaDesdePadrePara, puedeBorrar, puedeCrear, puedeModificar } from '../entities/registry';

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

const SIN_ROLES: string[] = [];

/**
 * Roles de la cuenta actual y permisos por operacion derivados del contrato (x-simaveh-roles).
 * Memoizado por los roles: las funciones son las mismas mientras no cambie la cuenta.
 */
export function usePermisos() {
  const { cuenta } = useAuth();
  const roles = cuenta?.roles ?? SIN_ROLES;
  return useMemo(
    () => ({
      // El nombre del rol sale del contrato (enum generado por orval), no se escribe a mano.
      esAdmin: roles.includes(CuentaRolesItem.Administrador),
      /** Puede crear (suelto o desde un padre): boton "Nuevo". */
      puedeCrear: (set: EntitySet) => puedeCrear(ENTITIES[set], roles),
      /** Alta desde el padre que corresponde usar (si no puede crear suelto). */
      altaDesdePadre: (set: EntitySet) => altaDesdePadrePara(ENTITIES[set], roles),
      /** Editar y cambiar relaciones ($ref). */
      puedeModificar: (set: EntitySet) => puedeModificar(ENTITIES[set], roles),
      puedeBorrar: (set: EntitySet) => puedeBorrar(ENTITIES[set], roles),
      /** Puede crear o modificar: lo que la cuenta gestiona (menu "Mis datos", tarjetas del inicio). */
      puedeGestionar: (set: EntitySet) => puedeCrear(ENTITIES[set], roles) || puedeModificar(ENTITIES[set], roles),
    }),
    [roles],
  );
}
