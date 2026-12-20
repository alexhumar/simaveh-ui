import { QueryClient } from '@tanstack/vue-query';
import { HttpError } from '../api/http';

/** Datos frescos por 30 segundos, sin volver a pedir al enfocar la ventana. */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      // Un reintento, salvo ante errores del cliente (400, 401, 403, 404): no se resuelven solos.
      retry: (intentos, error) => {
        const status = error instanceof HttpError ? error.status : 0;
        return intentos < 1 && !(status >= 400 && status < 500);
      },
      refetchOnWindowFocus: false,
    },
  },
});
