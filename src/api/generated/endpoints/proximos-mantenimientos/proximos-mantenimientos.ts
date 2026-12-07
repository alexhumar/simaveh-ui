/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import { useQuery } from '@tanstack/react-query';
import type {
  DataTag,
  DefinedInitialDataOptions,
  DefinedUseQueryResult,
  QueryClient,
  QueryFunction,
  QueryKey,
  UndefinedInitialDataOptions,
  UseQueryOptions,
  UseQueryResult,
} from '@tanstack/react-query';

import type { ListProximosMantenimientosParams, ProximoMantenimiento } from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType } from '../../../http';

type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];

const withQueryKey = <T extends object, K>(query: T, queryKey: K): T & { queryKey: K } => {
  const result = { queryKey } as T & { queryKey: K };
  for (const key of Object.keys(query)) {
    // The explicit queryKey always wins, matching the previous
    // `{ ...query, queryKey }` spread where it was set last.
    if (key === 'queryKey') continue;
    Object.defineProperty(result, key, {
      enumerable: true,
      configurable: true,
      get: () => (query as Record<string, unknown>)[key],
    });
  }
  return result;
};

/**
 * Se calculan en el momento a partir del kilometraje, los reemplazos hechos y la periodicidad de cada repuesto: vence por kilometros o por tiempo, lo que ocurra primero. Ver specs/02-dominio/mantenimiento.md.
 * @summary Proximos mantenimientos de los vehiculos de la cuenta (el Administrador ve los de todos), ordenados por urgencia.
 */
export const listProximosMantenimientos = (
  params?: ListProximosMantenimientosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ProximoMantenimiento[]>(
    { url: `/mantenimientos-proximos`, method: 'GET', params, signal },
    options,
  );
};

export const getListProximosMantenimientosQueryKey = (params?: ListProximosMantenimientosParams) => {
  return [`/mantenimientos-proximos`, ...(params ? [params] : [])] as const;
};

export const getListProximosMantenimientosQueryOptions = <
  TData = Awaited<ReturnType<typeof listProximosMantenimientos>>,
  TError = ErrorType<void>,
>(
  params?: ListProximosMantenimientosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listProximosMantenimientos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListProximosMantenimientosQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listProximosMantenimientos>>> = ({ signal }) =>
    listProximosMantenimientos(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listProximosMantenimientos>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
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
  params: undefined | ListProximosMantenimientosParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listProximosMantenimientos>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listProximosMantenimientos>>,
          TError,
          Awaited<ReturnType<typeof listProximosMantenimientos>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/**
 * Se calculan en el momento a partir del kilometraje, los reemplazos hechos y la periodicidad de cada repuesto: vence por kilometros o por tiempo, lo que ocurra primero. Ver specs/02-dominio/mantenimiento.md.
 * @summary Proximos mantenimientos de los vehiculos de la cuenta (el Administrador ve los de todos), ordenados por urgencia.
 */
export function useListProximosMantenimientos<
  TData = Awaited<ReturnType<typeof listProximosMantenimientos>>,
  TError = ErrorType<void>,
>(
  params?: ListProximosMantenimientosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listProximosMantenimientos>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listProximosMantenimientos>>,
          TError,
          Awaited<ReturnType<typeof listProximosMantenimientos>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/**
 * Se calculan en el momento a partir del kilometraje, los reemplazos hechos y la periodicidad de cada repuesto: vence por kilometros o por tiempo, lo que ocurra primero. Ver specs/02-dominio/mantenimiento.md.
 * @summary Proximos mantenimientos de los vehiculos de la cuenta (el Administrador ve los de todos), ordenados por urgencia.
 */
export function useListProximosMantenimientos<
  TData = Awaited<ReturnType<typeof listProximosMantenimientos>>,
  TError = ErrorType<void>,
>(
  params?: ListProximosMantenimientosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listProximosMantenimientos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/**
 * Se calculan en el momento a partir del kilometraje, los reemplazos hechos y la periodicidad de cada repuesto: vence por kilometros o por tiempo, lo que ocurra primero. Ver specs/02-dominio/mantenimiento.md.
 * @summary Proximos mantenimientos de los vehiculos de la cuenta (el Administrador ve los de todos), ordenados por urgencia.
 */
export function useListProximosMantenimientos<
  TData = Awaited<ReturnType<typeof listProximosMantenimientos>>,
  TError = ErrorType<void>,
>(
  params?: ListProximosMantenimientosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listProximosMantenimientos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListProximosMantenimientosQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}
