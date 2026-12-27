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
  GetTipoEntidadReparadoraParams,
  ListTipoEntidadReparadoraParams,
  TipoEntidadReparadora,
  TipoEntidadReparadoraCollectionResponseResponse,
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
export const listTipoEntidadReparadora = (
  params?: ListTipoEntidadReparadoraParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoEntidadReparadoraCollectionResponseResponse>(
    {
      url: `/simaveh/TiposEntidadReparadora`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getListTipoEntidadReparadoraQueryKey = (params?: ListTipoEntidadReparadoraParams) => {
  return [`/simaveh/TiposEntidadReparadora`, ...(params ? [params] : [])] as const;
};

export const getListTipoEntidadReparadoraQueryOptions = <
  TData = Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListTipoEntidadReparadoraParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTipoEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListTipoEntidadReparadoraQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTipoEntidadReparadora>>> = ({ signal }) =>
    listTipoEntidadReparadora(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
    TError,
    TData
  >;
};

export type ListTipoEntidadReparadoraQueryResult = NonNullable<Awaited<ReturnType<typeof listTipoEntidadReparadora>>>;
export type ListTipoEntidadReparadoraQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from TiposEntidadReparadora */
export function injectListTipoEntidadReparadora<
  TData = Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListTipoEntidadReparadoraParams | (() => ListTipoEntidadReparadoraParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTipoEntidadReparadora>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTipoEntidadReparadora>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListTipoEntidadReparadoraQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createTipoEntidadReparadora = (
  tipoEntidadReparadora: TipoEntidadReparadora,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoEntidadReparadora>(
    {
      url: `/simaveh/TiposEntidadReparadora`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: tipoEntidadReparadora,
      signal,
    },
    options,
  );
};

export const getCreateTipoEntidadReparadoraMutationKey = () => ['createTipoEntidadReparadora'] as const;

export const getCreateTipoEntidadReparadoraMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createTipoEntidadReparadora>>,
      TError,
      CreateTipoEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createTipoEntidadReparadora>>,
  TError,
  CreateTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTipoEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createTipoEntidadReparadora>>,
    CreateTipoEntidadReparadoraMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createTipoEntidadReparadora(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTipoEntidadReparadoraMutationResult = NonNullable<
  Awaited<ReturnType<typeof createTipoEntidadReparadora>>
>;
export type CreateTipoEntidadReparadoraMutationBody = TipoEntidadReparadora;
export type CreateTipoEntidadReparadoraMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateTipoEntidadReparadoraMutationVariables = { data: TipoEntidadReparadora };

/** @summary Add new entity to TiposEntidadReparadora */
export const injectCreateTipoEntidadReparadora = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createTipoEntidadReparadora>>,
    TError,
    CreateTipoEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createTipoEntidadReparadora>>,
  TError,
  CreateTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createTipoEntidadReparadoraMutationOptions = getCreateTipoEntidadReparadoraMutationOptions(http, options);

  return injectMutation(() => createTipoEntidadReparadoraMutationOptions);
};
export const getTipoEntidadReparadora = (
  id: number,
  params?: GetTipoEntidadReparadoraParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoEntidadReparadora>(
    {
      url: `/simaveh/TiposEntidadReparadora(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetTipoEntidadReparadoraQueryKey = (id: number, params?: GetTipoEntidadReparadoraParams) => {
  return [`/simaveh/TiposEntidadReparadora(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetTipoEntidadReparadoraQueryOptions = <
  TData = Awaited<ReturnType<typeof getTipoEntidadReparadora>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetTipoEntidadReparadoraParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTipoEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetTipoEntidadReparadoraQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTipoEntidadReparadora>>> = ({ signal }) =>
    getTipoEntidadReparadora(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getTipoEntidadReparadora>>,
    TError,
    TData
  >;
};

export type GetTipoEntidadReparadoraQueryResult = NonNullable<Awaited<ReturnType<typeof getTipoEntidadReparadora>>>;
export type GetTipoEntidadReparadoraQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from TiposEntidadReparadora by key */
export function injectGetTipoEntidadReparadora<
  TData = Awaited<ReturnType<typeof getTipoEntidadReparadora>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetTipoEntidadReparadoraParams | (() => GetTipoEntidadReparadoraParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTipoEntidadReparadora>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTipoEntidadReparadora>>, TError, TData>>;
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
    return getGetTipoEntidadReparadoraQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceTipoEntidadReparadora = (
  id: number,
  tipoEntidadReparadora: TipoEntidadReparadora,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposEntidadReparadora(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: tipoEntidadReparadora,
      signal,
    },
    options,
  );
};

export const getReplaceTipoEntidadReparadoraMutationKey = () => ['replaceTipoEntidadReparadora'] as const;

export const getReplaceTipoEntidadReparadoraMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>,
      TError,
      ReplaceTipoEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>,
  TError,
  ReplaceTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTipoEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>,
    ReplaceTipoEntidadReparadoraMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceTipoEntidadReparadora(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTipoEntidadReparadoraMutationResult = NonNullable<
  Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>
>;
export type ReplaceTipoEntidadReparadoraMutationBody = TipoEntidadReparadora;
export type ReplaceTipoEntidadReparadoraMutationError = ErroresValidacion | void;
export type ReplaceTipoEntidadReparadoraMutationVariables = { id: number; data: TipoEntidadReparadora };

/** @summary Reemplaza un/a TipoEntidadReparadora existente (todas sus propiedades). */
export const injectReplaceTipoEntidadReparadora = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>,
    TError,
    ReplaceTipoEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>,
  TError,
  ReplaceTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceTipoEntidadReparadoraMutationOptions = getReplaceTipoEntidadReparadoraMutationOptions(http, options);

  return injectMutation(() => replaceTipoEntidadReparadoraMutationOptions);
};
export const deleteTipoEntidadReparadora = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/TiposEntidadReparadora(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteTipoEntidadReparadoraMutationKey = () => ['deleteTipoEntidadReparadora'] as const;

export const getDeleteTipoEntidadReparadoraMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>,
      TError,
      DeleteTipoEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>,
  TError,
  DeleteTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTipoEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>,
    DeleteTipoEntidadReparadoraMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteTipoEntidadReparadora(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTipoEntidadReparadoraMutationResult = NonNullable<
  Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>
>;

export type DeleteTipoEntidadReparadoraMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteTipoEntidadReparadoraMutationVariables = { id: number };

/** @summary Delete entity from TiposEntidadReparadora */
export const injectDeleteTipoEntidadReparadora = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>,
    TError,
    DeleteTipoEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>,
  TError,
  DeleteTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteTipoEntidadReparadoraMutationOptions = getDeleteTipoEntidadReparadoraMutationOptions(http, options);

  return injectMutation(() => deleteTipoEntidadReparadoraMutationOptions);
};
export const updateTipoEntidadReparadora = (
  id: number,
  tipoEntidadReparadora: TipoEntidadReparadora,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposEntidadReparadora(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: tipoEntidadReparadora,
      signal,
    },
    options,
  );
};

export const getUpdateTipoEntidadReparadoraMutationKey = () => ['updateTipoEntidadReparadora'] as const;

export const getUpdateTipoEntidadReparadoraMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateTipoEntidadReparadora>>,
      TError,
      UpdateTipoEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateTipoEntidadReparadora>>,
  TError,
  UpdateTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTipoEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateTipoEntidadReparadora>>,
    UpdateTipoEntidadReparadoraMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateTipoEntidadReparadora(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTipoEntidadReparadoraMutationResult = NonNullable<
  Awaited<ReturnType<typeof updateTipoEntidadReparadora>>
>;
export type UpdateTipoEntidadReparadoraMutationBody = TipoEntidadReparadora;
export type UpdateTipoEntidadReparadoraMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateTipoEntidadReparadoraMutationVariables = { id: number; data: TipoEntidadReparadora };

/** @summary Update entity in TiposEntidadReparadora */
export const injectUpdateTipoEntidadReparadora = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateTipoEntidadReparadora>>,
    TError,
    UpdateTipoEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateTipoEntidadReparadora>>,
  TError,
  UpdateTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateTipoEntidadReparadoraMutationOptions = getUpdateTipoEntidadReparadoraMutationOptions(http, options);

  return injectMutation(() => updateTipoEntidadReparadoraMutationOptions);
};
