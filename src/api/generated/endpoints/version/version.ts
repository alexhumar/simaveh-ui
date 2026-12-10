/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import { HttpClient } from '@angular/common/http';

import { inject } from '@angular/core';

import { injectQuery } from '@tanstack/angular-query';
import type { CreateQueryOptions, CreateQueryResult, QueryFunction } from '@tanstack/angular-query';

import type { GetVersion200 } from '../../model';

import { httpClient } from '../../../http';

type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];

export const getVersion = (options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<GetVersion200>({ url: `/version`, method: 'GET', signal }, options);
};

export const getGetVersionQueryKey = () => {
  return [`/version`] as const;
};

export const getGetVersionQueryOptions = <TData = Awaited<ReturnType<typeof getVersion>>, TError = unknown>(
  http: HttpClient,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getVersion>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetVersionQueryKey();

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getVersion>>> = ({ signal }) => getVersion(http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getVersion>>,
    TError,
    TData
  >;
};

export type GetVersionQueryResult = NonNullable<Awaited<ReturnType<typeof getVersion>>>;
export type GetVersionQueryError = unknown;

/** @summary Version de la aplicacion. */
export function injectGetVersion<TData = Awaited<ReturnType<typeof getVersion>>, TError = unknown>(
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getVersion>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getVersion>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getGetVersionQueryOptions(http, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}
