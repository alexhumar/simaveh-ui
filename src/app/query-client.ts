import { HttpErrorResponse } from '@angular/common/http';
import { QueryClient } from '@tanstack/angular-query';

/**
 * Cliente de TanStack Query: datos frescos por 30 segundos, sin volver a pedir al enfocar la ventana y un reintento,
 * salvo ante errores del cliente (400, 401, 403, 404), que no se resuelven solos.
 */
export const crearQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        // Un reintento, salvo ante errores del cliente (400, 401, 403, 404): no se resuelven solos.
        retry: (intentos, error) => {
          const status = error instanceof HttpErrorResponse ? error.status : 0;
          return intentos < 1 && !(status >= 400 && status < 500);
        },
        refetchOnWindowFocus: false,
      },
    },
  });
