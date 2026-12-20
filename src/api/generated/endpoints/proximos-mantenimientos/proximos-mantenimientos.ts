/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import { useQuery } from '@tanstack/vue-query';
import type {
  DataTag,
  QueryClient,
  QueryFunction,
  QueryKey,
  UseQueryOptions,
  UseQueryReturnType,
} from '@tanstack/vue-query';

import { toValue, unref } from 'vue';
import type { MaybeRefOrGetter } from 'vue';

import type { ListProximosMantenimientosParams, ProximoMantenimiento } from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType } from '../../../http';

/**
 * Se calculan en el momento a partir del kilometraje, los reemplazos hechos y la periodicidad de cada repuesto: vence por kilometros o por tiempo, lo que ocurra primero. Ver specs/02-dominio/mantenimiento.md.
 * @summary Proximos mantenimientos de los vehiculos de la cuenta (el Administrador ve los de todos), ordenados por urgencia.
 */
export const listProximosMantenimientos = (
  params?: MaybeRefOrGetter<ListProximosMantenimientosParams>,
  signal?: AbortSignal,
) => {
  params = toValue(params);

  return httpClient<ProximoMantenimiento[]>({ url: `/mantenimientos-proximos`, method: 'GET', params, signal });
};

export const getListProximosMantenimientosQueryKey = (params?: MaybeRefOrGetter<ListProximosMantenimientosParams>) => {
  const queryKey = ['mantenimientos-proximos', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof listProximosMantenimientos>>, ErrorType<void>>;
};

export const getListProximosMantenimientosQueryOptions = <
  TData = Awaited<ReturnType<typeof listProximosMantenimientos>>,
  TError = ErrorType<void>,
>(
  params?: MaybeRefOrGetter<ListProximosMantenimientosParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listProximosMantenimientos>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListProximosMantenimientosQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listProximosMantenimientos>>> = ({ signal }) =>
    listProximosMantenimientos(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listProximosMantenimientos>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listProximosMantenimientos>>, TError> };
};

export type ListProximosMantenimientosQueryResult = NonNullable<Awaited<ReturnType<typeof listProximosMantenimientos>>>;
export type ListProximosMantenimientosQueryError = ErrorType<void>;

/**
 * Se calculan en el momento a partir del kilometraje, los reemplazos hechos y la periodicidad de cada repuesto: vence por kilometros o por tiempo, lo que ocurra primero. Ver specs/02-dominio/mantenimiento.md.
 * @summary Proximos mantenimientos de los vehiculos de la cuenta (el Administrador ve los de todos), ordenados por urgencia.
 */
export function useListProximosMantenimientos<
  TData = Awaited<ReturnType<typeof listProximosMantenimientos>>,
  TError = ErrorType<void>,
>(
  params?: MaybeRefOrGetter<ListProximosMantenimientosParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listProximosMantenimientos>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listProximosMantenimientos>>, TError>;
} {
  const queryOptions = getListProximosMantenimientosQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listProximosMantenimientos>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listProximosMantenimientos>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listProximosMantenimientos>>,
    TError
  >;

  return query;
}
