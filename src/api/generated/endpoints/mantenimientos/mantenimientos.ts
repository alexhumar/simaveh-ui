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
  GetMantenimientoParams,
  ListMantenimientoParams,
  Mantenimiento,
  MantenimientoCollectionResponseResponse,
  MantenimientoEscritura,
  MantenimientosGetMonedaMontoRecambioParams,
  MantenimientosGetRecambioParams,
  MantenimientosGetReparadorParams,
  MantenimientosGetServicioReparadorParams,
  Moneda,
  Recambio,
  ReferenceUpdate,
  Reparador,
  ServicioReparador,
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
export const listMantenimiento = (
  params?: ListMantenimientoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<MantenimientoCollectionResponseResponse>(
    { url: `/simaveh/Mantenimientos`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListMantenimientoQueryKey = (params?: ListMantenimientoParams) => {
  return [`/simaveh/Mantenimientos`, ...(params ? [params] : [])] as const;
};

export const getListMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof listMantenimiento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListMantenimientoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListMantenimientoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listMantenimiento>>> = ({ signal }) =>
    listMantenimiento(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listMantenimiento>>,
    TError,
    TData
  >;
};

export type ListMantenimientoQueryResult = NonNullable<Awaited<ReturnType<typeof listMantenimiento>>>;
export type ListMantenimientoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Mantenimientos */
export function injectListMantenimiento<
  TData = Awaited<ReturnType<typeof listMantenimiento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListMantenimientoParams | (() => ListMantenimientoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listMantenimiento>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listMantenimiento>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListMantenimientoQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createMantenimiento = (
  mantenimientoEscritura: MantenimientoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Mantenimiento>(
    {
      url: `/simaveh/Mantenimientos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: mantenimientoEscritura,
      signal,
    },
    options,
  );
};

export const getCreateMantenimientoMutationKey = () => ['createMantenimiento'] as const;

export const getCreateMantenimientoMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createMantenimiento>>,
      TError,
      CreateMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createMantenimiento>>,
  TError,
  CreateMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createMantenimiento>>,
    CreateMantenimientoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createMantenimiento(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateMantenimientoMutationResult = NonNullable<Awaited<ReturnType<typeof createMantenimiento>>>;
export type CreateMantenimientoMutationBody = MantenimientoEscritura;
export type CreateMantenimientoMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateMantenimientoMutationVariables = { data: MantenimientoEscritura };

/** @summary Add new entity to Mantenimientos */
export const injectCreateMantenimiento = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createMantenimiento>>,
    TError,
    CreateMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createMantenimiento>>,
  TError,
  CreateMantenimientoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createMantenimientoMutationOptions = getCreateMantenimientoMutationOptions(http, options);

  return injectMutation(() => createMantenimientoMutationOptions);
};
export const getMantenimiento = (
  id: number,
  params?: GetMantenimientoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Mantenimiento>(
    {
      url: `/simaveh/Mantenimientos(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetMantenimientoQueryKey = (id: number, params?: GetMantenimientoParams) => {
  return [`/simaveh/Mantenimientos(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof getMantenimiento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetMantenimientoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetMantenimientoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getMantenimiento>>> = ({ signal }) =>
    getMantenimiento(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getMantenimiento>>,
    TError,
    TData
  >;
};

export type GetMantenimientoQueryResult = NonNullable<Awaited<ReturnType<typeof getMantenimiento>>>;
export type GetMantenimientoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Mantenimientos by key */
export function injectGetMantenimiento<
  TData = Awaited<ReturnType<typeof getMantenimiento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetMantenimientoParams | (() => GetMantenimientoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getMantenimiento>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getMantenimiento>>, TError, TData>>;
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
    return getGetMantenimientoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceMantenimiento = (
  id: number,
  mantenimientoEscritura: MantenimientoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Mantenimientos(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: mantenimientoEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceMantenimientoMutationKey = () => ['replaceMantenimiento'] as const;

export const getReplaceMantenimientoMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceMantenimiento>>,
      TError,
      ReplaceMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceMantenimiento>>,
  TError,
  ReplaceMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceMantenimiento>>,
    ReplaceMantenimientoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceMantenimiento(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceMantenimientoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceMantenimiento>>>;
export type ReplaceMantenimientoMutationBody = MantenimientoEscritura;
export type ReplaceMantenimientoMutationError = ErroresValidacion | void;
export type ReplaceMantenimientoMutationVariables = { id: number; data: MantenimientoEscritura };

/** @summary Reemplaza un/a Mantenimiento existente (todas sus propiedades). */
export const injectReplaceMantenimiento = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceMantenimiento>>,
    TError,
    ReplaceMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceMantenimiento>>,
  TError,
  ReplaceMantenimientoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceMantenimientoMutationOptions = getReplaceMantenimientoMutationOptions(http, options);

  return injectMutation(() => replaceMantenimientoMutationOptions);
};
export const deleteMantenimiento = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Mantenimientos(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteMantenimientoMutationKey = () => ['deleteMantenimiento'] as const;

export const getDeleteMantenimientoMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteMantenimiento>>,
      TError,
      DeleteMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteMantenimiento>>,
  TError,
  DeleteMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteMantenimiento>>,
    DeleteMantenimientoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteMantenimiento(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteMantenimientoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteMantenimiento>>>;

export type DeleteMantenimientoMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteMantenimientoMutationVariables = { id: number };

/** @summary Delete entity from Mantenimientos */
export const injectDeleteMantenimiento = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteMantenimiento>>,
    TError,
    DeleteMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteMantenimiento>>,
  TError,
  DeleteMantenimientoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteMantenimientoMutationOptions = getDeleteMantenimientoMutationOptions(http, options);

  return injectMutation(() => deleteMantenimientoMutationOptions);
};
export const updateMantenimiento = (
  id: number,
  mantenimientoEscritura: MantenimientoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Mantenimientos(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: mantenimientoEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateMantenimientoMutationKey = () => ['updateMantenimiento'] as const;

export const getUpdateMantenimientoMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateMantenimiento>>,
      TError,
      UpdateMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateMantenimiento>>,
  TError,
  UpdateMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateMantenimiento>>,
    UpdateMantenimientoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateMantenimiento(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateMantenimientoMutationResult = NonNullable<Awaited<ReturnType<typeof updateMantenimiento>>>;
export type UpdateMantenimientoMutationBody = MantenimientoEscritura;
export type UpdateMantenimientoMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateMantenimientoMutationVariables = { id: number; data: MantenimientoEscritura };

/** @summary Update entity in Mantenimientos */
export const injectUpdateMantenimiento = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateMantenimiento>>,
    TError,
    UpdateMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateMantenimiento>>,
  TError,
  UpdateMantenimientoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateMantenimientoMutationOptions = getUpdateMantenimientoMutationOptions(http, options);

  return injectMutation(() => updateMantenimientoMutationOptions);
};
export const mantenimientosGetMonedaMontoRecambio = (
  id: number,
  params?: MantenimientosGetMonedaMontoRecambioParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Moneda>(
    {
      url: `/simaveh/Mantenimientos(${id})/MonedaMontoRecambio`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getMantenimientosGetMonedaMontoRecambioQueryKey = (
  id: number,
  params?: MantenimientosGetMonedaMontoRecambioParams,
) => {
  return [`/simaveh/Mantenimientos(${id})/MonedaMontoRecambio`, ...(params ? [params] : [])] as const;
};

export const getMantenimientosGetMonedaMontoRecambioQueryOptions = <
  TData = Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: MantenimientosGetMonedaMontoRecambioParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getMantenimientosGetMonedaMontoRecambioQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>> = ({ signal }) =>
    mantenimientosGetMonedaMontoRecambio(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>,
    TError,
    TData
  >;
};

export type MantenimientosGetMonedaMontoRecambioQueryResult = NonNullable<
  Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>
>;
export type MantenimientosGetMonedaMontoRecambioQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get MonedaMontoRecambio from Mantenimientos */
export function injectMantenimientosGetMonedaMontoRecambio<
  TData = Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: MantenimientosGetMonedaMontoRecambioParams | (() => MantenimientosGetMonedaMontoRecambioParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>, TError, TData>
        >;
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
    return getMantenimientosGetMonedaMontoRecambioQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const mantenimientosGetRecambio = (
  id: number,
  params?: MantenimientosGetRecambioParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Recambio>(
    {
      url: `/simaveh/Mantenimientos(${id})/Recambio`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getMantenimientosGetRecambioQueryKey = (id: number, params?: MantenimientosGetRecambioParams) => {
  return [`/simaveh/Mantenimientos(${id})/Recambio`, ...(params ? [params] : [])] as const;
};

export const getMantenimientosGetRecambioQueryOptions = <
  TData = Awaited<ReturnType<typeof mantenimientosGetRecambio>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: MantenimientosGetRecambioParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof mantenimientosGetRecambio>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getMantenimientosGetRecambioQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof mantenimientosGetRecambio>>> = ({ signal }) =>
    mantenimientosGetRecambio(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof mantenimientosGetRecambio>>,
    TError,
    TData
  >;
};

export type MantenimientosGetRecambioQueryResult = NonNullable<Awaited<ReturnType<typeof mantenimientosGetRecambio>>>;
export type MantenimientosGetRecambioQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Recambio from Mantenimientos */
export function injectMantenimientosGetRecambio<
  TData = Awaited<ReturnType<typeof mantenimientosGetRecambio>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: MantenimientosGetRecambioParams | (() => MantenimientosGetRecambioParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof mantenimientosGetRecambio>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof mantenimientosGetRecambio>>, TError, TData>>;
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
    return getMantenimientosGetRecambioQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const mantenimientosGetReparador = (
  id: number,
  params?: MantenimientosGetReparadorParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Reparador>(
    {
      url: `/simaveh/Mantenimientos(${id})/Reparador`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getMantenimientosGetReparadorQueryKey = (id: number, params?: MantenimientosGetReparadorParams) => {
  return [`/simaveh/Mantenimientos(${id})/Reparador`, ...(params ? [params] : [])] as const;
};

export const getMantenimientosGetReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof mantenimientosGetReparador>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: MantenimientosGetReparadorParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof mantenimientosGetReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getMantenimientosGetReparadorQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof mantenimientosGetReparador>>> = ({ signal }) =>
    mantenimientosGetReparador(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof mantenimientosGetReparador>>,
    TError,
    TData
  >;
};

export type MantenimientosGetReparadorQueryResult = NonNullable<Awaited<ReturnType<typeof mantenimientosGetReparador>>>;
export type MantenimientosGetReparadorQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Reparador from Mantenimientos */
export function injectMantenimientosGetReparador<
  TData = Awaited<ReturnType<typeof mantenimientosGetReparador>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: MantenimientosGetReparadorParams | (() => MantenimientosGetReparadorParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof mantenimientosGetReparador>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof mantenimientosGetReparador>>, TError, TData>>;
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
    return getMantenimientosGetReparadorQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const mantenimientosGetServicioReparador = (
  id: number,
  params?: MantenimientosGetServicioReparadorParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ServicioReparador>(
    {
      url: `/simaveh/Mantenimientos(${id})/ServicioReparador`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getMantenimientosGetServicioReparadorQueryKey = (
  id: number,
  params?: MantenimientosGetServicioReparadorParams,
) => {
  return [`/simaveh/Mantenimientos(${id})/ServicioReparador`, ...(params ? [params] : [])] as const;
};

export const getMantenimientosGetServicioReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: MantenimientosGetServicioReparadorParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getMantenimientosGetServicioReparadorQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>> = ({ signal }) =>
    mantenimientosGetServicioReparador(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>,
    TError,
    TData
  >;
};

export type MantenimientosGetServicioReparadorQueryResult = NonNullable<
  Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>
>;
export type MantenimientosGetServicioReparadorQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get ServicioReparador from Mantenimientos */
export function injectMantenimientosGetServicioReparador<
  TData = Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: MantenimientosGetServicioReparadorParams | (() => MantenimientosGetServicioReparadorParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>, TError, TData>
        >;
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
    return getMantenimientosGetServicioReparadorQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const mantenimientosUpdateRef = (
  id: number,
  navigationProperty: 'MonedaMontoRecambio' | 'Recambio' | 'Reparador' | 'ServicioReparador',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Mantenimientos(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getMantenimientosUpdateRefMutationKey = () => ['mantenimientosUpdateRef'] as const;

export const getMantenimientosUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof mantenimientosUpdateRef>>,
      TError,
      MantenimientosUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof mantenimientosUpdateRef>>,
  TError,
  MantenimientosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getMantenimientosUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof mantenimientosUpdateRef>>,
    MantenimientosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return mantenimientosUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type MantenimientosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof mantenimientosUpdateRef>>>;
export type MantenimientosUpdateRefMutationBody = ReferenceUpdate;
export type MantenimientosUpdateRefMutationError = ErroresValidacion | void;
export type MantenimientosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'MonedaMontoRecambio' | 'Recambio' | 'Reparador' | 'ServicioReparador';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Mantenimiento. */
export const injectMantenimientosUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof mantenimientosUpdateRef>>,
    TError,
    MantenimientosUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof mantenimientosUpdateRef>>,
  TError,
  MantenimientosUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const mantenimientosUpdateRefMutationOptions = getMantenimientosUpdateRefMutationOptions(http, options);

  return injectMutation(() => mantenimientosUpdateRefMutationOptions);
};
