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

import { unref } from 'vue';

import type { GetVersion200 } from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType } from '../../../http';

/**
 * @summary Version de la aplicacion.
 */
export const getVersion = (signal?: AbortSignal) => {
  return httpClient<GetVersion200>({ url: `/version`, method: 'GET', signal });
};

export const getGetVersionQueryKey = () => {
  const queryKey = ['version'] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getVersion>>, ErrorType<unknown>>;
};

export const getGetVersionQueryOptions = <
  TData = Awaited<ReturnType<typeof getVersion>>,
  TError = ErrorType<unknown>,
>(options?: {
  query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getVersion>>, TError, TData>>;
}) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetVersionQueryKey();

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getVersion>>> = ({ signal }) => getVersion(signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getVersion>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getVersion>>, TError> };
};

export type GetVersionQueryResult = NonNullable<Awaited<ReturnType<typeof getVersion>>>;
export type GetVersionQueryError = ErrorType<unknown>;

/** @summary Version de la aplicacion. */
export function useGetVersion<TData = Awaited<ReturnType<typeof getVersion>>, TError = ErrorType<unknown>>(
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getVersion>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getVersion>>, TError> } {
  const queryOptions = getGetVersionQueryOptions(options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getVersion>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getVersion>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getVersion>>, TError>;

  return query;
}
