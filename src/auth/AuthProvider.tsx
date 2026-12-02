import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { login as loginApi, me } from '../api/generated/endpoints/auth/auth';
import type { Cuenta } from '../api/generated/model';
import { AuthContext, type AuthContextValue } from './AuthContext';
import { alInvalidarSesion, borrarSesion, guardarSesion, leerSesion } from './session';

/**
 * Sesion de la aplicacion: login/logout, cuenta actual y reaccion ante un token rechazado por la API.
 * Al cambiar de sesion se vacia la cache de React Query (no mezclar datos entre cuentas).
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [cuenta, setCuenta] = useState<Cuenta | null>(null);
  // Hay token guardado: se valida con /auth/me antes de mostrar la aplicacion.
  const [cargando, setCargando] = useState(() => leerSesion() !== null);

  const cerrarSesion = useCallback(() => {
    borrarSesion();
    queryClient.clear();
    setCuenta(null);
  }, [queryClient]);

  useEffect(() => {
    alInvalidarSesion(cerrarSesion);
    if (leerSesion()) {
      me()
        .then(setCuenta)
        .catch(cerrarSesion)
        .finally(() => setCargando(false));
    }
    return () => alInvalidarSesion(undefined);
  }, [cerrarSesion]);

  const value = useMemo<AuthContextValue>(
    () => ({
      cuenta,
      cargando,
      login: async (usuario, password) => {
        const respuesta = await loginApi({ usuario, password });
        guardarSesion({ token: respuesta.token, expiraEn: respuesta.expiraEn });
        queryClient.clear();
        setCuenta(respuesta.cuenta);
      },
      logout: cerrarSesion,
      refrescarCuenta: async () => setCuenta(await me()),
    }),
    [cuenta, cargando, cerrarSesion, queryClient],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
