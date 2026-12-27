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
  GetUbicacionPiezaParams,
  ListUbicacionPiezaParams,
  UbicacionPieza,
  UbicacionPiezaCollectionResponseResponse,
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
export const listUbicacionPieza = (
  params?: ListUbicacionPiezaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<UbicacionPiezaCollectionResponseResponse>(
    {
      url: `/simaveh/UbicacionesPieza`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getListUbicacionPiezaQueryKey = (params?: ListUbicacionPiezaParams) => {
  return [`/simaveh/UbicacionesPieza`, ...(params ? [params] : [])] as const;
};

export const getListUbicacionPiezaQueryOptions = <
  TData = Awaited<ReturnType<typeof listUbicacionPieza>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListUbicacionPiezaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listUbicacionPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListUbicacionPiezaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listUbicacionPieza>>> = ({ signal }) =>
    listUbicacionPieza(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listUbicacionPieza>>,
    TError,
    TData
  >;
};

export type ListUbicacionPiezaQueryResult = NonNullable<Awaited<ReturnType<typeof listUbicacionPieza>>>;
export type ListUbicacionPiezaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from UbicacionesPieza */
export function injectListUbicacionPieza<
  TData = Awaited<ReturnType<typeof listUbicacionPieza>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListUbicacionPiezaParams | (() => ListUbicacionPiezaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listUbicacionPieza>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listUbicacionPieza>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListUbicacionPiezaQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createUbicacionPieza = (
  ubicacionPieza: UbicacionPieza,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<UbicacionPieza>(
    {
      url: `/simaveh/UbicacionesPieza`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: ubicacionPieza,
      signal,
    },
    options,
  );
};

export const getCreateUbicacionPiezaMutationKey = () => ['createUbicacionPieza'] as const;

export const getCreateUbicacionPiezaMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createUbicacionPieza>>,
      TError,
      CreateUbicacionPiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createUbicacionPieza>>,
  TError,
  CreateUbicacionPiezaMutationVariables,
  TContext
> => {
  const mutationKey = getCreateUbicacionPiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createUbicacionPieza>>,
    CreateUbicacionPiezaMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createUbicacionPieza(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateUbicacionPiezaMutationResult = NonNullable<Awaited<ReturnType<typeof createUbicacionPieza>>>;
export type CreateUbicacionPiezaMutationBody = UbicacionPieza;
export type CreateUbicacionPiezaMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateUbicacionPiezaMutationVariables = { data: UbicacionPieza };

/** @summary Add new entity to UbicacionesPieza */
export const injectCreateUbicacionPieza = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createUbicacionPieza>>,
    TError,
    CreateUbicacionPiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createUbicacionPieza>>,
  TError,
  CreateUbicacionPiezaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createUbicacionPiezaMutationOptions = getCreateUbicacionPiezaMutationOptions(http, options);

  return injectMutation(() => createUbicacionPiezaMutationOptions);
};
export const getUbicacionPieza = (
  id: string,
  params?: GetUbicacionPiezaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<UbicacionPieza>(
    {
      url: `/simaveh/UbicacionesPieza('${id}')`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetUbicacionPiezaQueryKey = (id: string, params?: GetUbicacionPiezaParams) => {
  return [`/simaveh/UbicacionesPieza('${id}')`, ...(params ? [params] : [])] as const;
};

export const getGetUbicacionPiezaQueryOptions = <
  TData = Awaited<ReturnType<typeof getUbicacionPieza>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: string,
  params?: GetUbicacionPiezaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getUbicacionPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetUbicacionPiezaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getUbicacionPieza>>> = ({ signal }) =>
    getUbicacionPieza(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getUbicacionPieza>>,
    TError,
    TData
  >;
};

export type GetUbicacionPiezaQueryResult = NonNullable<Awaited<ReturnType<typeof getUbicacionPieza>>>;
export type GetUbicacionPiezaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from UbicacionesPieza by key */
export function injectGetUbicacionPieza<
  TData = Awaited<ReturnType<typeof getUbicacionPieza>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: string | (() => string),
  params?: GetUbicacionPiezaParams | (() => GetUbicacionPiezaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getUbicacionPieza>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getUbicacionPieza>>, TError, TData>>;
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
    return getGetUbicacionPiezaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceUbicacionPieza = (
  id: string,
  ubicacionPieza: UbicacionPieza,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/UbicacionesPieza('${id}')`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: ubicacionPieza,
      signal,
    },
    options,
  );
};

export const getReplaceUbicacionPiezaMutationKey = () => ['replaceUbicacionPieza'] as const;

export const getReplaceUbicacionPiezaMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceUbicacionPieza>>,
      TError,
      ReplaceUbicacionPiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceUbicacionPieza>>,
  TError,
  ReplaceUbicacionPiezaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceUbicacionPiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceUbicacionPieza>>,
    ReplaceUbicacionPiezaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceUbicacionPieza(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceUbicacionPiezaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceUbicacionPieza>>>;
export type ReplaceUbicacionPiezaMutationBody = UbicacionPieza;
export type ReplaceUbicacionPiezaMutationError = ErroresValidacion | void;
export type ReplaceUbicacionPiezaMutationVariables = { id: string; data: UbicacionPieza };

/** @summary Reemplaza un/a UbicacionPieza existente (todas sus propiedades). */
export const injectReplaceUbicacionPieza = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceUbicacionPieza>>,
    TError,
    ReplaceUbicacionPiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceUbicacionPieza>>,
  TError,
  ReplaceUbicacionPiezaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceUbicacionPiezaMutationOptions = getReplaceUbicacionPiezaMutationOptions(http, options);

  return injectMutation(() => replaceUbicacionPiezaMutationOptions);
};
export const deleteUbicacionPieza = (
  id: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/UbicacionesPieza('${id}')`, method: 'DELETE', signal }, options);
};

export const getDeleteUbicacionPiezaMutationKey = () => ['deleteUbicacionPieza'] as const;

export const getDeleteUbicacionPiezaMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteUbicacionPieza>>,
      TError,
      DeleteUbicacionPiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteUbicacionPieza>>,
  TError,
  DeleteUbicacionPiezaMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteUbicacionPiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteUbicacionPieza>>,
    DeleteUbicacionPiezaMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteUbicacionPieza(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteUbicacionPiezaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteUbicacionPieza>>>;

export type DeleteUbicacionPiezaMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteUbicacionPiezaMutationVariables = { id: string };

/** @summary Delete entity from UbicacionesPieza */
export const injectDeleteUbicacionPieza = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteUbicacionPieza>>,
    TError,
    DeleteUbicacionPiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteUbicacionPieza>>,
  TError,
  DeleteUbicacionPiezaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteUbicacionPiezaMutationOptions = getDeleteUbicacionPiezaMutationOptions(http, options);

  return injectMutation(() => deleteUbicacionPiezaMutationOptions);
};
export const updateUbicacionPieza = (
  id: string,
  ubicacionPieza: UbicacionPieza,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/UbicacionesPieza('${id}')`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: ubicacionPieza,
      signal,
    },
    options,
  );
};

export const getUpdateUbicacionPiezaMutationKey = () => ['updateUbicacionPieza'] as const;

export const getUpdateUbicacionPiezaMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateUbicacionPieza>>,
      TError,
      UpdateUbicacionPiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateUbicacionPieza>>,
  TError,
  UpdateUbicacionPiezaMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateUbicacionPiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateUbicacionPieza>>,
    UpdateUbicacionPiezaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateUbicacionPieza(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateUbicacionPiezaMutationResult = NonNullable<Awaited<ReturnType<typeof updateUbicacionPieza>>>;
export type UpdateUbicacionPiezaMutationBody = UbicacionPieza;
export type UpdateUbicacionPiezaMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateUbicacionPiezaMutationVariables = { id: string; data: UbicacionPieza };

/** @summary Update entity in UbicacionesPieza */
export const injectUpdateUbicacionPieza = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateUbicacionPieza>>,
    TError,
    UpdateUbicacionPiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateUbicacionPieza>>,
  TError,
  UpdateUbicacionPiezaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateUbicacionPiezaMutationOptions = getUpdateUbicacionPiezaMutationOptions(http, options);

  return injectMutation(() => updateUbicacionPiezaMutationOptions);
};
