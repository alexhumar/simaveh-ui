import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { login as loginApi, me } from '../api/generated/endpoints/auth/auth';
import type { Cuenta } from '../api/generated/model/cuenta';
import type { RespuestaLogin } from '../api/generated/model/respuestaLogin';
import { AuthContext, type AuthContextValue } from './AuthContext';
import { alInvalidarSesion, borrarSesion, escucharOtrasPestanas, guardarSesion, leerSesion } from './session';

/**
 * Sesion de la aplicacion: login/logout, cuenta actual, reaccion ante un token rechazado por la API y
 * sincronizacion con las otras pestañas. Al cambiar de cuenta se vacia la cache de React Query (no mezclar datos).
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

    // Otra pestaña cerro sesion: se cierra aca. Inicio sesion (o la renovo): se lee la cuenta con el token nuevo.
    const dejarDeEscuchar = escucharOtrasPestanas((sesion) => {
      if (!sesion) {
        cerrarSesion();
        return;
      }
      me()
        .then((nueva) => {
          // Puede ser otra cuenta: no reutilizar datos cacheados.
          queryClient.clear();
          setCuenta(nueva);
        })
        .catch(cerrarSesion);
    });

    return () => {
      alInvalidarSesion(undefined);
      dejarDeEscuchar();
    };
  }, [cerrarSesion, queryClient]);

  const actualizarSesion = useCallback((respuesta: RespuestaLogin) => {
    guardarSesion({ token: respuesta.token, expiraEn: respuesta.expiraEn });
    setCuenta(respuesta.cuenta);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      cuenta,
      cargando,
      login: async (usuario, password) => {
        const respuesta = await loginApi({ usuario, password });
        queryClient.clear();
        actualizarSesion(respuesta);
      },
      logout: cerrarSesion,
      actualizarSesion,
    }),
    [cuenta, cargando, cerrarSesion, actualizarSesion, queryClient],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
