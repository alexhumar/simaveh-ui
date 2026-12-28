/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import { HttpClient } from '@angular/common/http';

import { inject } from '@angular/core';

import { injectMutation, injectQuery } from '@tanstack/angular-query';
import type {
  CreateMutationOptions,
  CreateMutationResult,
  CreateQueryOptions,
  CreateQueryResult,
  MutationFunction,
  QueryFunction,
} from '@tanstack/angular-query';

import type {
  ErrorResponse,
  ErroresValidacion,
  GetMonedaParams,
  ListMonedaParams,
  Moneda,
  MonedaCollectionResponseResponse,
} from '../../model';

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
export const listMoneda = (
  params?: ListMonedaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<MonedaCollectionResponseResponse>(
    { url: `/simaveh/Monedas`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListMonedaQueryKey = (params?: ListMonedaParams) => {
  return [`/simaveh/Monedas`, ...(params ? [params] : [])] as const;
};

export const getListMonedaQueryOptions = <
  TData = Awaited<ReturnType<typeof listMoneda>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListMonedaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listMoneda>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListMonedaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listMoneda>>> = ({ signal }) =>
    listMoneda(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listMoneda>>,
    TError,
    TData
  >;
};

export type ListMonedaQueryResult = NonNullable<Awaited<ReturnType<typeof listMoneda>>>;
export type ListMonedaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Monedas */
export function injectListMoneda<
  TData = Awaited<ReturnType<typeof listMoneda>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListMonedaParams | (() => ListMonedaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listMoneda>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listMoneda>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListMonedaQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createMoneda = (moneda: Moneda, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<Moneda>(
    { url: `/simaveh/Monedas`, method: 'POST', headers: { 'Content-Type': 'application/json' }, data: moneda, signal },
    options,
  );
};

export const getCreateMonedaMutationKey = () => ['createMoneda'] as const;

export const getCreateMonedaMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createMoneda>>,
      TError,
      CreateMonedaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof createMoneda>>, TError, CreateMonedaMutationVariables, TContext> => {
  const mutationKey = getCreateMonedaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createMoneda>>, CreateMonedaMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createMoneda(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateMonedaMutationResult = NonNullable<Awaited<ReturnType<typeof createMoneda>>>;
export type CreateMonedaMutationBody = Moneda;
export type CreateMonedaMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateMonedaMutationVariables = { data: Moneda };

/** @summary Add new entity to Monedas */
export const injectCreateMoneda = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createMoneda>>,
    TError,
    CreateMonedaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof createMoneda>>, TError, CreateMonedaMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const createMonedaMutationOptions = getCreateMonedaMutationOptions(http, options);

  return injectMutation(() => createMonedaMutationOptions);
};
export const getMoneda = (
  id: string,
  params?: GetMonedaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Moneda>(
    {
      url: `/simaveh/Monedas('${id}')`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetMonedaQueryKey = (id: string, params?: GetMonedaParams) => {
  return [`/simaveh/Monedas('${id}')`, ...(params ? [params] : [])] as const;
};

export const getGetMonedaQueryOptions = <
  TData = Awaited<ReturnType<typeof getMoneda>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: string,
  params?: GetMonedaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getMoneda>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetMonedaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getMoneda>>> = ({ signal }) =>
    getMoneda(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getMoneda>>,
    TError,
    TData
  >;
};

export type GetMonedaQueryResult = NonNullable<Awaited<ReturnType<typeof getMoneda>>>;
export type GetMonedaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Monedas by key */
export function injectGetMoneda<
  TData = Awaited<ReturnType<typeof getMoneda>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: string | (() => string),
  params?: GetMonedaParams | (() => GetMonedaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getMoneda>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getMoneda>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _id = typeof id === 'function' ? id() : id;
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getGetMonedaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceMoneda = (
  id: string,
  moneda: Moneda,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Monedas('${id}')`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: moneda,
      signal,
    },
    options,
  );
};

export const getReplaceMonedaMutationKey = () => ['replaceMoneda'] as const;

export const getReplaceMonedaMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceMoneda>>,
      TError,
      ReplaceMonedaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceMoneda>>,
  TError,
  ReplaceMonedaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceMonedaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceMoneda>>, ReplaceMonedaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceMoneda(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceMonedaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceMoneda>>>;
export type ReplaceMonedaMutationBody = Moneda;
export type ReplaceMonedaMutationError = ErroresValidacion | void;
export type ReplaceMonedaMutationVariables = { id: string; data: Moneda };

/** @summary Reemplaza un/a Moneda existente (todas sus propiedades). */
export const injectReplaceMoneda = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceMoneda>>,
    TError,
    ReplaceMonedaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceMoneda>>,
  TError,
  ReplaceMonedaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceMonedaMutationOptions = getReplaceMonedaMutationOptions(http, options);

  return injectMutation(() => replaceMonedaMutationOptions);
};
export const deleteMoneda = (id: string, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Monedas('${id}')`, method: 'DELETE', signal }, options);
};

export const getDeleteMonedaMutationKey = () => ['deleteMoneda'] as const;

export const getDeleteMonedaMutationOptions = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteMoneda>>,
      TError,
      DeleteMonedaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof deleteMoneda>>, TError, DeleteMonedaMutationVariables, TContext> => {
  const mutationKey = getDeleteMonedaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteMoneda>>, DeleteMonedaMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteMoneda(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteMonedaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteMoneda>>>;

export type DeleteMonedaMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteMonedaMutationVariables = { id: string };

/** @summary Delete entity from Monedas */
export const injectDeleteMoneda = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteMoneda>>,
    TError,
    DeleteMonedaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof deleteMoneda>>, TError, DeleteMonedaMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const deleteMonedaMutationOptions = getDeleteMonedaMutationOptions(http, options);

  return injectMutation(() => deleteMonedaMutationOptions);
};
export const updateMoneda = (
  id: string,
  moneda: Moneda,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Monedas('${id}')`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: moneda,
      signal,
    },
    options,
  );
};

export const getUpdateMonedaMutationKey = () => ['updateMoneda'] as const;

export const getUpdateMonedaMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateMoneda>>,
      TError,
      UpdateMonedaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof updateMoneda>>, TError, UpdateMonedaMutationVariables, TContext> => {
  const mutationKey = getUpdateMonedaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateMoneda>>, UpdateMonedaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateMoneda(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateMonedaMutationResult = NonNullable<Awaited<ReturnType<typeof updateMoneda>>>;
export type UpdateMonedaMutationBody = Moneda;
export type UpdateMonedaMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateMonedaMutationVariables = { id: string; data: Moneda };

/** @summary Update entity in Monedas */
export const injectUpdateMoneda = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateMoneda>>,
    TError,
    UpdateMonedaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof updateMoneda>>, TError, UpdateMonedaMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const updateMonedaMutationOptions = getUpdateMonedaMutationOptions(http, options);

  return injectMutation(() => updateMonedaMutationOptions);
};
