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
  GetTipoDocumentoParams,
  ListTipoDocumentoParams,
  TipoDocumento,
  TipoDocumentoCollectionResponseResponse,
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
export const listTipoDocumento = (
  params?: ListTipoDocumentoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoDocumentoCollectionResponseResponse>(
    { url: `/simaveh/TiposDocumento`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListTipoDocumentoQueryKey = (params?: ListTipoDocumentoParams) => {
  return [`/simaveh/TiposDocumento`, ...(params ? [params] : [])] as const;
};

export const getListTipoDocumentoQueryOptions = <
  TData = Awaited<ReturnType<typeof listTipoDocumento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListTipoDocumentoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListTipoDocumentoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTipoDocumento>>> = ({ signal }) =>
    listTipoDocumento(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listTipoDocumento>>,
    TError,
    TData
  >;
};

export type ListTipoDocumentoQueryResult = NonNullable<Awaited<ReturnType<typeof listTipoDocumento>>>;
export type ListTipoDocumentoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from TiposDocumento */
export function injectListTipoDocumento<
  TData = Awaited<ReturnType<typeof listTipoDocumento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListTipoDocumentoParams | (() => ListTipoDocumentoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTipoDocumento>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTipoDocumento>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListTipoDocumentoQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createTipoDocumento = (
  tipoDocumento: TipoDocumento,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoDocumento>(
    {
      url: `/simaveh/TiposDocumento`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: tipoDocumento,
      signal,
    },
    options,
  );
};

export const getCreateTipoDocumentoMutationKey = () => ['createTipoDocumento'] as const;

export const getCreateTipoDocumentoMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createTipoDocumento>>,
      TError,
      CreateTipoDocumentoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createTipoDocumento>>,
  TError,
  CreateTipoDocumentoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTipoDocumentoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createTipoDocumento>>,
    CreateTipoDocumentoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createTipoDocumento(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTipoDocumentoMutationResult = NonNullable<Awaited<ReturnType<typeof createTipoDocumento>>>;
export type CreateTipoDocumentoMutationBody = TipoDocumento;
export type CreateTipoDocumentoMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateTipoDocumentoMutationVariables = { data: TipoDocumento };

/** @summary Add new entity to TiposDocumento */
export const injectCreateTipoDocumento = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createTipoDocumento>>,
    TError,
    CreateTipoDocumentoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createTipoDocumento>>,
  TError,
  CreateTipoDocumentoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createTipoDocumentoMutationOptions = getCreateTipoDocumentoMutationOptions(http, options);

  return injectMutation(() => createTipoDocumentoMutationOptions);
};
export const getTipoDocumento = (
  id: number,
  params?: GetTipoDocumentoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoDocumento>(
    {
      url: `/simaveh/TiposDocumento(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetTipoDocumentoQueryKey = (id: number, params?: GetTipoDocumentoParams) => {
  return [`/simaveh/TiposDocumento(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetTipoDocumentoQueryOptions = <
  TData = Awaited<ReturnType<typeof getTipoDocumento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetTipoDocumentoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetTipoDocumentoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTipoDocumento>>> = ({ signal }) =>
    getTipoDocumento(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getTipoDocumento>>,
    TError,
    TData
  >;
};

export type GetTipoDocumentoQueryResult = NonNullable<Awaited<ReturnType<typeof getTipoDocumento>>>;
export type GetTipoDocumentoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from TiposDocumento by key */
export function injectGetTipoDocumento<
  TData = Awaited<ReturnType<typeof getTipoDocumento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetTipoDocumentoParams | (() => GetTipoDocumentoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTipoDocumento>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTipoDocumento>>, TError, TData>>;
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
    return getGetTipoDocumentoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceTipoDocumento = (
  id: number,
  tipoDocumento: TipoDocumento,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposDocumento(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: tipoDocumento,
      signal,
    },
    options,
  );
};

export const getReplaceTipoDocumentoMutationKey = () => ['replaceTipoDocumento'] as const;

export const getReplaceTipoDocumentoMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceTipoDocumento>>,
      TError,
      ReplaceTipoDocumentoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceTipoDocumento>>,
  TError,
  ReplaceTipoDocumentoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTipoDocumentoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceTipoDocumento>>,
    ReplaceTipoDocumentoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceTipoDocumento(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTipoDocumentoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceTipoDocumento>>>;
export type ReplaceTipoDocumentoMutationBody = TipoDocumento;
export type ReplaceTipoDocumentoMutationError = ErroresValidacion | void;
export type ReplaceTipoDocumentoMutationVariables = { id: number; data: TipoDocumento };

/** @summary Reemplaza un/a TipoDocumento existente (todas sus propiedades). */
export const injectReplaceTipoDocumento = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceTipoDocumento>>,
    TError,
    ReplaceTipoDocumentoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceTipoDocumento>>,
  TError,
  ReplaceTipoDocumentoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceTipoDocumentoMutationOptions = getReplaceTipoDocumentoMutationOptions(http, options);

  return injectMutation(() => replaceTipoDocumentoMutationOptions);
};
export const deleteTipoDocumento = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/TiposDocumento(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteTipoDocumentoMutationKey = () => ['deleteTipoDocumento'] as const;

export const getDeleteTipoDocumentoMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteTipoDocumento>>,
      TError,
      DeleteTipoDocumentoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteTipoDocumento>>,
  TError,
  DeleteTipoDocumentoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTipoDocumentoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteTipoDocumento>>,
    DeleteTipoDocumentoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteTipoDocumento(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTipoDocumentoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteTipoDocumento>>>;

export type DeleteTipoDocumentoMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteTipoDocumentoMutationVariables = { id: number };

/** @summary Delete entity from TiposDocumento */
export const injectDeleteTipoDocumento = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteTipoDocumento>>,
    TError,
    DeleteTipoDocumentoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteTipoDocumento>>,
  TError,
  DeleteTipoDocumentoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteTipoDocumentoMutationOptions = getDeleteTipoDocumentoMutationOptions(http, options);

  return injectMutation(() => deleteTipoDocumentoMutationOptions);
};
export const updateTipoDocumento = (
  id: number,
  tipoDocumento: TipoDocumento,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposDocumento(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: tipoDocumento,
      signal,
    },
    options,
  );
};

export const getUpdateTipoDocumentoMutationKey = () => ['updateTipoDocumento'] as const;

export const getUpdateTipoDocumentoMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateTipoDocumento>>,
      TError,
      UpdateTipoDocumentoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateTipoDocumento>>,
  TError,
  UpdateTipoDocumentoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTipoDocumentoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateTipoDocumento>>,
    UpdateTipoDocumentoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateTipoDocumento(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTipoDocumentoMutationResult = NonNullable<Awaited<ReturnType<typeof updateTipoDocumento>>>;
export type UpdateTipoDocumentoMutationBody = TipoDocumento;
export type UpdateTipoDocumentoMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateTipoDocumentoMutationVariables = { id: number; data: TipoDocumento };

/** @summary Update entity in TiposDocumento */
export const injectUpdateTipoDocumento = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateTipoDocumento>>,
    TError,
    UpdateTipoDocumentoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateTipoDocumento>>,
  TError,
  UpdateTipoDocumentoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateTipoDocumentoMutationOptions = getUpdateTipoDocumentoMutationOptions(http, options);

  return injectMutation(() => updateTipoDocumentoMutationOptions);
};
