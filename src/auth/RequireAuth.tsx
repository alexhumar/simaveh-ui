import { Center, Loader } from '@mantine/core';
import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';

/** Exige sesion: si no hay, redirige al login recordando a donde se queria ir. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { cuenta, cargando } = useAuth();
  const location = useLocation();

  if (cargando) {
    return (
      <Center h="100vh">
        <Loader />
      </Center>
    );
  }
  if (!cuenta) {
    const volver = `${location.pathname}${location.search}`;
    return <Navigate to={volver === '/' ? '/login' : `/login?volver=${encodeURIComponent(volver)}`} replace />;
  }
  return children;
}
