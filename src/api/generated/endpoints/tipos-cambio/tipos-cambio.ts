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
  GetTipoCambioParams,
  ListTipoCambioParams,
  Moneda,
  ReferenceUpdate,
  TipoCambio,
  TipoCambioCollectionResponseResponse,
  TipoCambioEscritura,
  TiposCambioGetMonedaDestinoParams,
  TiposCambioGetMonedaOrigenParams,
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
export const listTipoCambio = (
  params?: ListTipoCambioParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoCambioCollectionResponseResponse>(
    { url: `/simaveh/TiposCambio`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListTipoCambioQueryKey = (params?: ListTipoCambioParams) => {
  return [`/simaveh/TiposCambio`, ...(params ? [params] : [])] as const;
};

export const getListTipoCambioQueryOptions = <
  TData = Awaited<ReturnType<typeof listTipoCambio>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListTipoCambioParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTipoCambio>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListTipoCambioQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTipoCambio>>> = ({ signal }) =>
    listTipoCambio(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listTipoCambio>>,
    TError,
    TData
  >;
};

export type ListTipoCambioQueryResult = NonNullable<Awaited<ReturnType<typeof listTipoCambio>>>;
export type ListTipoCambioQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from TiposCambio */
export function injectListTipoCambio<
  TData = Awaited<ReturnType<typeof listTipoCambio>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListTipoCambioParams | (() => ListTipoCambioParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTipoCambio>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTipoCambio>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListTipoCambioQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createTipoCambio = (
  tipoCambioEscritura: TipoCambioEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoCambio>(
    {
      url: `/simaveh/TiposCambio`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: tipoCambioEscritura,
      signal,
    },
    options,
  );
};

export const getCreateTipoCambioMutationKey = () => ['createTipoCambio'] as const;

export const getCreateTipoCambioMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createTipoCambio>>,
      TError,
      CreateTipoCambioMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createTipoCambio>>,
  TError,
  CreateTipoCambioMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTipoCambioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createTipoCambio>>,
    CreateTipoCambioMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createTipoCambio(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTipoCambioMutationResult = NonNullable<Awaited<ReturnType<typeof createTipoCambio>>>;
export type CreateTipoCambioMutationBody = TipoCambioEscritura;
export type CreateTipoCambioMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateTipoCambioMutationVariables = { data: TipoCambioEscritura };

/** @summary Add new entity to TiposCambio */
export const injectCreateTipoCambio = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createTipoCambio>>,
    TError,
    CreateTipoCambioMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createTipoCambio>>,
  TError,
  CreateTipoCambioMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createTipoCambioMutationOptions = getCreateTipoCambioMutationOptions(http, options);

  return injectMutation(() => createTipoCambioMutationOptions);
};
export const getTipoCambio = (
  id: number,
  params?: GetTipoCambioParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoCambio>(
    {
      url: `/simaveh/TiposCambio(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetTipoCambioQueryKey = (id: number, params?: GetTipoCambioParams) => {
  return [`/simaveh/TiposCambio(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetTipoCambioQueryOptions = <
  TData = Awaited<ReturnType<typeof getTipoCambio>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetTipoCambioParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTipoCambio>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetTipoCambioQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTipoCambio>>> = ({ signal }) =>
    getTipoCambio(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getTipoCambio>>,
    TError,
    TData
  >;
};

export type GetTipoCambioQueryResult = NonNullable<Awaited<ReturnType<typeof getTipoCambio>>>;
export type GetTipoCambioQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from TiposCambio by key */
export function injectGetTipoCambio<
  TData = Awaited<ReturnType<typeof getTipoCambio>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetTipoCambioParams | (() => GetTipoCambioParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTipoCambio>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTipoCambio>>, TError, TData>>;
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
    return getGetTipoCambioQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceTipoCambio = (
  id: number,
  tipoCambioEscritura: TipoCambioEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposCambio(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: tipoCambioEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceTipoCambioMutationKey = () => ['replaceTipoCambio'] as const;

export const getReplaceTipoCambioMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceTipoCambio>>,
      TError,
      ReplaceTipoCambioMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceTipoCambio>>,
  TError,
  ReplaceTipoCambioMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTipoCambioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceTipoCambio>>,
    ReplaceTipoCambioMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceTipoCambio(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTipoCambioMutationResult = NonNullable<Awaited<ReturnType<typeof replaceTipoCambio>>>;
export type ReplaceTipoCambioMutationBody = TipoCambioEscritura;
export type ReplaceTipoCambioMutationError = ErroresValidacion | void;
export type ReplaceTipoCambioMutationVariables = { id: number; data: TipoCambioEscritura };

/** @summary Reemplaza un/a TipoCambio existente (todas sus propiedades). */
export const injectReplaceTipoCambio = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceTipoCambio>>,
    TError,
    ReplaceTipoCambioMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceTipoCambio>>,
  TError,
  ReplaceTipoCambioMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceTipoCambioMutationOptions = getReplaceTipoCambioMutationOptions(http, options);

  return injectMutation(() => replaceTipoCambioMutationOptions);
};
export const deleteTipoCambio = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/TiposCambio(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteTipoCambioMutationKey = () => ['deleteTipoCambio'] as const;

export const getDeleteTipoCambioMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteTipoCambio>>,
      TError,
      DeleteTipoCambioMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteTipoCambio>>,
  TError,
  DeleteTipoCambioMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTipoCambioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteTipoCambio>>,
    DeleteTipoCambioMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteTipoCambio(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTipoCambioMutationResult = NonNullable<Awaited<ReturnType<typeof deleteTipoCambio>>>;

export type DeleteTipoCambioMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteTipoCambioMutationVariables = { id: number };

/** @summary Delete entity from TiposCambio */
export const injectDeleteTipoCambio = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteTipoCambio>>,
    TError,
    DeleteTipoCambioMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteTipoCambio>>,
  TError,
  DeleteTipoCambioMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteTipoCambioMutationOptions = getDeleteTipoCambioMutationOptions(http, options);

  return injectMutation(() => deleteTipoCambioMutationOptions);
};
export const updateTipoCambio = (
  id: number,
  tipoCambioEscritura: TipoCambioEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposCambio(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: tipoCambioEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateTipoCambioMutationKey = () => ['updateTipoCambio'] as const;

export const getUpdateTipoCambioMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateTipoCambio>>,
      TError,
      UpdateTipoCambioMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateTipoCambio>>,
  TError,
  UpdateTipoCambioMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTipoCambioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateTipoCambio>>,
    UpdateTipoCambioMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateTipoCambio(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTipoCambioMutationResult = NonNullable<Awaited<ReturnType<typeof updateTipoCambio>>>;
export type UpdateTipoCambioMutationBody = TipoCambioEscritura;
export type UpdateTipoCambioMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateTipoCambioMutationVariables = { id: number; data: TipoCambioEscritura };

/** @summary Update entity in TiposCambio */
export const injectUpdateTipoCambio = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateTipoCambio>>,
    TError,
    UpdateTipoCambioMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateTipoCambio>>,
  TError,
  UpdateTipoCambioMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateTipoCambioMutationOptions = getUpdateTipoCambioMutationOptions(http, options);

  return injectMutation(() => updateTipoCambioMutationOptions);
};
export const tiposCambioGetMonedaDestino = (
  id: number,
  params?: TiposCambioGetMonedaDestinoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Moneda>(
    {
      url: `/simaveh/TiposCambio(${id})/MonedaDestino`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getTiposCambioGetMonedaDestinoQueryKey = (id: number, params?: TiposCambioGetMonedaDestinoParams) => {
  return [`/simaveh/TiposCambio(${id})/MonedaDestino`, ...(params ? [params] : [])] as const;
};

export const getTiposCambioGetMonedaDestinoQueryOptions = <
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: TiposCambioGetMonedaDestinoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getTiposCambioGetMonedaDestinoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>> = ({ signal }) =>
    tiposCambioGetMonedaDestino(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>,
    TError,
    TData
  >;
};

export type TiposCambioGetMonedaDestinoQueryResult = NonNullable<
  Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>
>;
export type TiposCambioGetMonedaDestinoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get MonedaDestino from TiposCambio */
export function injectTiposCambioGetMonedaDestino<
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: TiposCambioGetMonedaDestinoParams | (() => TiposCambioGetMonedaDestinoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>, TError, TData>>;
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
    return getTiposCambioGetMonedaDestinoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const tiposCambioGetMonedaOrigen = (
  id: number,
  params?: TiposCambioGetMonedaOrigenParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Moneda>(
    {
      url: `/simaveh/TiposCambio(${id})/MonedaOrigen`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getTiposCambioGetMonedaOrigenQueryKey = (id: number, params?: TiposCambioGetMonedaOrigenParams) => {
  return [`/simaveh/TiposCambio(${id})/MonedaOrigen`, ...(params ? [params] : [])] as const;
};

export const getTiposCambioGetMonedaOrigenQueryOptions = <
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: TiposCambioGetMonedaOrigenParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getTiposCambioGetMonedaOrigenQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>> = ({ signal }) =>
    tiposCambioGetMonedaOrigen(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>,
    TError,
    TData
  >;
};

export type TiposCambioGetMonedaOrigenQueryResult = NonNullable<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>>;
export type TiposCambioGetMonedaOrigenQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get MonedaOrigen from TiposCambio */
export function injectTiposCambioGetMonedaOrigen<
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: TiposCambioGetMonedaOrigenParams | (() => TiposCambioGetMonedaOrigenParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>, TError, TData>>;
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
    return getTiposCambioGetMonedaOrigenQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const tiposCambioUpdateRef = (
  id: number,
  navigationProperty: 'MonedaDestino' | 'MonedaOrigen',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposCambio(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getTiposCambioUpdateRefMutationKey = () => ['tiposCambioUpdateRef'] as const;

export const getTiposCambioUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof tiposCambioUpdateRef>>,
      TError,
      TiposCambioUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof tiposCambioUpdateRef>>,
  TError,
  TiposCambioUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getTiposCambioUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof tiposCambioUpdateRef>>,
    TiposCambioUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return tiposCambioUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type TiposCambioUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof tiposCambioUpdateRef>>>;
export type TiposCambioUpdateRefMutationBody = ReferenceUpdate;
export type TiposCambioUpdateRefMutationError = ErroresValidacion | void;
export type TiposCambioUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'MonedaDestino' | 'MonedaOrigen';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de TipoCambio. */
export const injectTiposCambioUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof tiposCambioUpdateRef>>,
    TError,
    TiposCambioUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof tiposCambioUpdateRef>>,
  TError,
  TiposCambioUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const tiposCambioUpdateRefMutationOptions = getTiposCambioUpdateRefMutationOptions(http, options);

  return injectMutation(() => tiposCambioUpdateRefMutationOptions);
};
