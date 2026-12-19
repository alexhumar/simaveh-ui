/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import { HttpClient } from '@angular/common/http';

import { inject } from '@angular/core';

import { injectQuery } from '@tanstack/angular-query';
import type { CreateQueryOptions, CreateQueryResult, QueryFunction } from '@tanstack/angular-query';

import type { ListProximosMantenimientosParams, ProximoMantenimiento } from '../../model';

import { httpClient } from '../../../http';

type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];

type AngularHttpParamValue = string | number | boolean | Array<string | number | boolean>;
type AngularHttpParamValueWithNullable = AngularHttpParamValue | null;

function filterParams(
  params: object,
  requiredNullableKeys?: ReadonlySet<string>,
  preserveRequiredNullables?: false,
  passthroughKeys?: undefined,
): Record<string, AngularHttpParamValue>;
function filterParams(
  params: object,
  requiredNullableKeys: ReadonlySet<string> | undefined,
  preserveRequiredNullables: true,
  passthroughKeys?: undefined,
): Record<string, AngularHttpParamValueWithNullable>;
function filterParams(
  params: object,
  requiredNullableKeys: ReadonlySet<string> | undefined,
  preserveRequiredNullables: boolean | undefined,
  passthroughKeys: ReadonlySet<string>,
): Record<string, unknown>;
function filterParams(
  params: object,
  requiredNullableKeys: ReadonlySet<string> = new Set(),
  preserveRequiredNullables = false,
  passthroughKeys: ReadonlySet<string> = new Set(),
): Record<string, unknown> {
  const filteredParams: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(params as Record<string, unknown>)) {
    if (passthroughKeys.has(key)) {
      if (value !== undefined) {
        filteredParams[key] = value;
      }
      continue;
    }
    if (Array.isArray(value)) {
      const filtered = value
        .filter(
          (item) =>
            item != null &&
            (typeof item === 'string' ||
              typeof item === 'number' ||
              typeof item === 'boolean' ||
              (item instanceof Date && !Number.isNaN(item.getTime()))),
        )
        .map((item) => (item instanceof Date ? item.toISOString() : item)) as Array<string | number | boolean>;
      if (filtered.length) {
        filteredParams[key] = filtered;
      }
    } else if (value === null && requiredNullableKeys.has(key)) {
      // With a paramsSerializer (preserveRequiredNullables) the literal null
      // is passed through for it to consume; without one, emit an empty
      // string so the required key still reaches the wire as `?key=`
      // instead of being silently dropped. See #3712.
      filteredParams[key] = preserveRequiredNullables ? null : '';
    } else if (value instanceof Date && !Number.isNaN(value.getTime())) {
      // useDates produces Date query params; serialize to ISO so they reach
      // the wire instead of being dropped by the primitive check below. See #3856.
      filteredParams[key] = value.toISOString();
    } else if (
      value != null &&
      (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean')
    ) {
      filteredParams[key] = value;
    }
  }
  return filteredParams;
}
export const listProximosMantenimientos = (
  params?: ListProximosMantenimientosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ProximoMantenimiento[]>(
    { url: `/mantenimientos-proximos`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListProximosMantenimientosQueryKey = (params?: ListProximosMantenimientosParams) => {
  return [`/mantenimientos-proximos`, ...(params ? [params] : [])] as const;
};

export const getListProximosMantenimientosQueryOptions = <
  TData = Awaited<ReturnType<typeof listProximosMantenimientos>>,
  TError = void,
>(
  http: HttpClient,
  params?: ListProximosMantenimientosParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listProximosMantenimientos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListProximosMantenimientosQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listProximosMantenimientos>>> = ({ signal }) =>
    listProximosMantenimientos(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listProximosMantenimientos>>,
    TError,
    TData
  >;
};

export type ListProximosMantenimientosQueryResult = NonNullable<Awaited<ReturnType<typeof listProximosMantenimientos>>>;
export type ListProximosMantenimientosQueryError = void;

/**
 * Se calculan en el momento a partir del kilometraje, los reemplazos hechos y la periodicidad de cada repuesto: vence por kilometros o por tiempo, lo que ocurra primero. Ver specs/02-dominio/mantenimiento.md.
 * @summary Proximos mantenimientos de los vehiculos de la cuenta (el Administrador ve los de todos), ordenados por urgencia.
 */
export function injectListProximosMantenimientos<
  TData = Awaited<ReturnType<typeof listProximosMantenimientos>>,
  TError = void,
>(
  params?: ListProximosMantenimientosParams | (() => ListProximosMantenimientosParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listProximosMantenimientos>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listProximosMantenimientos>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListProximosMantenimientosQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}
