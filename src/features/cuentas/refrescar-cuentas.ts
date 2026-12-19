import { QueryClient } from '@tanstack/angular-query';
import { getListCuentasQueryKey } from '../../api/generated/endpoints/cuentas/cuentas';

/** Vuelve a leer la lista de cuentas despues de una modificacion. */
export function refrescarCuentas(queryClient: QueryClient) {
  return queryClient.invalidateQueries({ queryKey: getListCuentasQueryKey() });
}
