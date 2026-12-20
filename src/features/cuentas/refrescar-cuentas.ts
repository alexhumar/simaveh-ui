import type { QueryClient } from '@tanstack/vue-query';
import { getListCuentasQueryKey } from '../../api/generated/endpoints/cuentas/cuentas';

/** Vuelve a leer la lista de cuentas despues de una modificacion. */
export function refrescarCuentas(queryClient: QueryClient) {
  return queryClient.invalidateQueries({ queryKey: getListCuentasQueryKey() });
}
