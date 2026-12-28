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
  GetTipoFuenteEnergiaParams,
  ListTipoFuenteEnergiaParams,
  TipoFuenteEnergia,
  TipoFuenteEnergiaCollectionResponseResponse,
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
export const listTipoFuenteEnergia = (
  params?: ListTipoFuenteEnergiaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoFuenteEnergiaCollectionResponseResponse>(
    {
      url: `/simaveh/TiposFuenteEnergia`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getListTipoFuenteEnergiaQueryKey = (params?: ListTipoFuenteEnergiaParams) => {
  return [`/simaveh/TiposFuenteEnergia`, ...(params ? [params] : [])] as const;
};

export const getListTipoFuenteEnergiaQueryOptions = <
  TData = Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListTipoFuenteEnergiaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTipoFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListTipoFuenteEnergiaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTipoFuenteEnergia>>> = ({ signal }) =>
    listTipoFuenteEnergia(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
    TError,
    TData
  >;
};

export type ListTipoFuenteEnergiaQueryResult = NonNullable<Awaited<ReturnType<typeof listTipoFuenteEnergia>>>;
export type ListTipoFuenteEnergiaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from TiposFuenteEnergia */
export function injectListTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListTipoFuenteEnergiaParams | (() => ListTipoFuenteEnergiaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTipoFuenteEnergia>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTipoFuenteEnergia>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListTipoFuenteEnergiaQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createTipoFuenteEnergia = (
  tipoFuenteEnergia: TipoFuenteEnergia,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoFuenteEnergia>(
    {
      url: `/simaveh/TiposFuenteEnergia`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: tipoFuenteEnergia,
      signal,
    },
    options,
  );
};

export const getCreateTipoFuenteEnergiaMutationKey = () => ['createTipoFuenteEnergia'] as const;

export const getCreateTipoFuenteEnergiaMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createTipoFuenteEnergia>>,
      TError,
      CreateTipoFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createTipoFuenteEnergia>>,
  TError,
  CreateTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTipoFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createTipoFuenteEnergia>>,
    CreateTipoFuenteEnergiaMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createTipoFuenteEnergia(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTipoFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof createTipoFuenteEnergia>>>;
export type CreateTipoFuenteEnergiaMutationBody = TipoFuenteEnergia;
export type CreateTipoFuenteEnergiaMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateTipoFuenteEnergiaMutationVariables = { data: TipoFuenteEnergia };

/** @summary Add new entity to TiposFuenteEnergia */
export const injectCreateTipoFuenteEnergia = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createTipoFuenteEnergia>>,
    TError,
    CreateTipoFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createTipoFuenteEnergia>>,
  TError,
  CreateTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createTipoFuenteEnergiaMutationOptions = getCreateTipoFuenteEnergiaMutationOptions(http, options);

  return injectMutation(() => createTipoFuenteEnergiaMutationOptions);
};
export const getTipoFuenteEnergia = (
  id: number,
  params?: GetTipoFuenteEnergiaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoFuenteEnergia>(
    {
      url: `/simaveh/TiposFuenteEnergia(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetTipoFuenteEnergiaQueryKey = (id: number, params?: GetTipoFuenteEnergiaParams) => {
  return [`/simaveh/TiposFuenteEnergia(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetTipoFuenteEnergiaQueryOptions = <
  TData = Awaited<ReturnType<typeof getTipoFuenteEnergia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetTipoFuenteEnergiaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTipoFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetTipoFuenteEnergiaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTipoFuenteEnergia>>> = ({ signal }) =>
    getTipoFuenteEnergia(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getTipoFuenteEnergia>>,
    TError,
    TData
  >;
};

export type GetTipoFuenteEnergiaQueryResult = NonNullable<Awaited<ReturnType<typeof getTipoFuenteEnergia>>>;
export type GetTipoFuenteEnergiaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from TiposFuenteEnergia by key */
export function injectGetTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof getTipoFuenteEnergia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetTipoFuenteEnergiaParams | (() => GetTipoFuenteEnergiaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTipoFuenteEnergia>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTipoFuenteEnergia>>, TError, TData>>;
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
    return getGetTipoFuenteEnergiaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceTipoFuenteEnergia = (
  id: number,
  tipoFuenteEnergia: TipoFuenteEnergia,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposFuenteEnergia(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: tipoFuenteEnergia,
      signal,
    },
    options,
  );
};

export const getReplaceTipoFuenteEnergiaMutationKey = () => ['replaceTipoFuenteEnergia'] as const;

export const getReplaceTipoFuenteEnergiaMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceTipoFuenteEnergia>>,
      TError,
      ReplaceTipoFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceTipoFuenteEnergia>>,
  TError,
  ReplaceTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTipoFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceTipoFuenteEnergia>>,
    ReplaceTipoFuenteEnergiaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceTipoFuenteEnergia(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTipoFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceTipoFuenteEnergia>>>;
export type ReplaceTipoFuenteEnergiaMutationBody = TipoFuenteEnergia;
export type ReplaceTipoFuenteEnergiaMutationError = ErroresValidacion | void;
export type ReplaceTipoFuenteEnergiaMutationVariables = { id: number; data: TipoFuenteEnergia };

/** @summary Reemplaza un/a TipoFuenteEnergia existente (todas sus propiedades). */
export const injectReplaceTipoFuenteEnergia = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceTipoFuenteEnergia>>,
    TError,
    ReplaceTipoFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceTipoFuenteEnergia>>,
  TError,
  ReplaceTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceTipoFuenteEnergiaMutationOptions = getReplaceTipoFuenteEnergiaMutationOptions(http, options);

  return injectMutation(() => replaceTipoFuenteEnergiaMutationOptions);
};
export const deleteTipoFuenteEnergia = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/TiposFuenteEnergia(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteTipoFuenteEnergiaMutationKey = () => ['deleteTipoFuenteEnergia'] as const;

export const getDeleteTipoFuenteEnergiaMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteTipoFuenteEnergia>>,
      TError,
      DeleteTipoFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteTipoFuenteEnergia>>,
  TError,
  DeleteTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTipoFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteTipoFuenteEnergia>>,
    DeleteTipoFuenteEnergiaMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteTipoFuenteEnergia(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTipoFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteTipoFuenteEnergia>>>;

export type DeleteTipoFuenteEnergiaMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteTipoFuenteEnergiaMutationVariables = { id: number };

/** @summary Delete entity from TiposFuenteEnergia */
export const injectDeleteTipoFuenteEnergia = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteTipoFuenteEnergia>>,
    TError,
    DeleteTipoFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteTipoFuenteEnergia>>,
  TError,
  DeleteTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteTipoFuenteEnergiaMutationOptions = getDeleteTipoFuenteEnergiaMutationOptions(http, options);

  return injectMutation(() => deleteTipoFuenteEnergiaMutationOptions);
};
export const updateTipoFuenteEnergia = (
  id: number,
  tipoFuenteEnergia: TipoFuenteEnergia,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposFuenteEnergia(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: tipoFuenteEnergia,
      signal,
    },
    options,
  );
};

export const getUpdateTipoFuenteEnergiaMutationKey = () => ['updateTipoFuenteEnergia'] as const;

export const getUpdateTipoFuenteEnergiaMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateTipoFuenteEnergia>>,
      TError,
      UpdateTipoFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateTipoFuenteEnergia>>,
  TError,
  UpdateTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTipoFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateTipoFuenteEnergia>>,
    UpdateTipoFuenteEnergiaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateTipoFuenteEnergia(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTipoFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof updateTipoFuenteEnergia>>>;
export type UpdateTipoFuenteEnergiaMutationBody = TipoFuenteEnergia;
export type UpdateTipoFuenteEnergiaMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateTipoFuenteEnergiaMutationVariables = { id: number; data: TipoFuenteEnergia };

/** @summary Update entity in TiposFuenteEnergia */
export const injectUpdateTipoFuenteEnergia = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateTipoFuenteEnergia>>,
    TError,
    UpdateTipoFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateTipoFuenteEnergia>>,
  TError,
  UpdateTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateTipoFuenteEnergiaMutationOptions = getUpdateTipoFuenteEnergiaMutationOptions(http, options);

  return injectMutation(() => updateTipoFuenteEnergiaMutationOptions);
};
