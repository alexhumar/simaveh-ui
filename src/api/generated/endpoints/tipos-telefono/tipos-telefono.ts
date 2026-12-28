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
  GetTipoTelefonoParams,
  ListTipoTelefonoParams,
  TipoTelefono,
  TipoTelefonoCollectionResponseResponse,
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
export const listTipoTelefono = (
  params?: ListTipoTelefonoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoTelefonoCollectionResponseResponse>(
    { url: `/simaveh/TiposTelefono`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListTipoTelefonoQueryKey = (params?: ListTipoTelefonoParams) => {
  return [`/simaveh/TiposTelefono`, ...(params ? [params] : [])] as const;
};

export const getListTipoTelefonoQueryOptions = <
  TData = Awaited<ReturnType<typeof listTipoTelefono>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListTipoTelefonoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTipoTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListTipoTelefonoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTipoTelefono>>> = ({ signal }) =>
    listTipoTelefono(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listTipoTelefono>>,
    TError,
    TData
  >;
};

export type ListTipoTelefonoQueryResult = NonNullable<Awaited<ReturnType<typeof listTipoTelefono>>>;
export type ListTipoTelefonoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from TiposTelefono */
export function injectListTipoTelefono<
  TData = Awaited<ReturnType<typeof listTipoTelefono>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListTipoTelefonoParams | (() => ListTipoTelefonoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTipoTelefono>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTipoTelefono>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListTipoTelefonoQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createTipoTelefono = (
  tipoTelefono: TipoTelefono,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoTelefono>(
    {
      url: `/simaveh/TiposTelefono`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: tipoTelefono,
      signal,
    },
    options,
  );
};

export const getCreateTipoTelefonoMutationKey = () => ['createTipoTelefono'] as const;

export const getCreateTipoTelefonoMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createTipoTelefono>>,
      TError,
      CreateTipoTelefonoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createTipoTelefono>>,
  TError,
  CreateTipoTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTipoTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createTipoTelefono>>,
    CreateTipoTelefonoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createTipoTelefono(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTipoTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof createTipoTelefono>>>;
export type CreateTipoTelefonoMutationBody = TipoTelefono;
export type CreateTipoTelefonoMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateTipoTelefonoMutationVariables = { data: TipoTelefono };

/** @summary Add new entity to TiposTelefono */
export const injectCreateTipoTelefono = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createTipoTelefono>>,
    TError,
    CreateTipoTelefonoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createTipoTelefono>>,
  TError,
  CreateTipoTelefonoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createTipoTelefonoMutationOptions = getCreateTipoTelefonoMutationOptions(http, options);

  return injectMutation(() => createTipoTelefonoMutationOptions);
};
export const getTipoTelefono = (
  id: number,
  params?: GetTipoTelefonoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoTelefono>(
    {
      url: `/simaveh/TiposTelefono(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetTipoTelefonoQueryKey = (id: number, params?: GetTipoTelefonoParams) => {
  return [`/simaveh/TiposTelefono(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetTipoTelefonoQueryOptions = <
  TData = Awaited<ReturnType<typeof getTipoTelefono>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetTipoTelefonoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTipoTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetTipoTelefonoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTipoTelefono>>> = ({ signal }) =>
    getTipoTelefono(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getTipoTelefono>>,
    TError,
    TData
  >;
};

export type GetTipoTelefonoQueryResult = NonNullable<Awaited<ReturnType<typeof getTipoTelefono>>>;
export type GetTipoTelefonoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from TiposTelefono by key */
export function injectGetTipoTelefono<
  TData = Awaited<ReturnType<typeof getTipoTelefono>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetTipoTelefonoParams | (() => GetTipoTelefonoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTipoTelefono>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTipoTelefono>>, TError, TData>>;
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
    return getGetTipoTelefonoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceTipoTelefono = (
  id: number,
  tipoTelefono: TipoTelefono,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposTelefono(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: tipoTelefono,
      signal,
    },
    options,
  );
};

export const getReplaceTipoTelefonoMutationKey = () => ['replaceTipoTelefono'] as const;

export const getReplaceTipoTelefonoMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceTipoTelefono>>,
      TError,
      ReplaceTipoTelefonoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceTipoTelefono>>,
  TError,
  ReplaceTipoTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTipoTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceTipoTelefono>>,
    ReplaceTipoTelefonoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceTipoTelefono(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTipoTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceTipoTelefono>>>;
export type ReplaceTipoTelefonoMutationBody = TipoTelefono;
export type ReplaceTipoTelefonoMutationError = ErroresValidacion | void;
export type ReplaceTipoTelefonoMutationVariables = { id: number; data: TipoTelefono };

/** @summary Reemplaza un/a TipoTelefono existente (todas sus propiedades). */
export const injectReplaceTipoTelefono = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceTipoTelefono>>,
    TError,
    ReplaceTipoTelefonoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceTipoTelefono>>,
  TError,
  ReplaceTipoTelefonoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceTipoTelefonoMutationOptions = getReplaceTipoTelefonoMutationOptions(http, options);

  return injectMutation(() => replaceTipoTelefonoMutationOptions);
};
export const deleteTipoTelefono = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/TiposTelefono(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteTipoTelefonoMutationKey = () => ['deleteTipoTelefono'] as const;

export const getDeleteTipoTelefonoMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteTipoTelefono>>,
      TError,
      DeleteTipoTelefonoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteTipoTelefono>>,
  TError,
  DeleteTipoTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTipoTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteTipoTelefono>>,
    DeleteTipoTelefonoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteTipoTelefono(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTipoTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteTipoTelefono>>>;

export type DeleteTipoTelefonoMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteTipoTelefonoMutationVariables = { id: number };

/** @summary Delete entity from TiposTelefono */
export const injectDeleteTipoTelefono = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteTipoTelefono>>,
    TError,
    DeleteTipoTelefonoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteTipoTelefono>>,
  TError,
  DeleteTipoTelefonoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteTipoTelefonoMutationOptions = getDeleteTipoTelefonoMutationOptions(http, options);

  return injectMutation(() => deleteTipoTelefonoMutationOptions);
};
export const updateTipoTelefono = (
  id: number,
  tipoTelefono: TipoTelefono,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposTelefono(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: tipoTelefono,
      signal,
    },
    options,
  );
};

export const getUpdateTipoTelefonoMutationKey = () => ['updateTipoTelefono'] as const;

export const getUpdateTipoTelefonoMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateTipoTelefono>>,
      TError,
      UpdateTipoTelefonoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateTipoTelefono>>,
  TError,
  UpdateTipoTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTipoTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateTipoTelefono>>,
    UpdateTipoTelefonoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateTipoTelefono(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTipoTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof updateTipoTelefono>>>;
export type UpdateTipoTelefonoMutationBody = TipoTelefono;
export type UpdateTipoTelefonoMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateTipoTelefonoMutationVariables = { id: number; data: TipoTelefono };

/** @summary Update entity in TiposTelefono */
export const injectUpdateTipoTelefono = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateTipoTelefono>>,
    TError,
    UpdateTipoTelefonoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateTipoTelefono>>,
  TError,
  UpdateTipoTelefonoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateTipoTelefonoMutationOptions = getUpdateTipoTelefonoMutationOptions(http, options);

  return injectMutation(() => updateTipoTelefonoMutationOptions);
};
