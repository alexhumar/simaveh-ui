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
  EntidadReparadora,
  ErrorResponse,
  ErroresValidacion,
  GetServicioReparadorParams,
  ListServicioReparadorParams,
  Mantenimiento,
  MantenimientoCollectionResponseResponse,
  MantenimientoEscritura,
  Moneda,
  ReferenceCreate,
  ReferenceUpdate,
  ServicioReparador,
  ServicioReparadorCollectionResponseResponse,
  ServicioReparadorEscritura,
  ServiciosReparadoresGetEntidadReparadoraParams,
  ServiciosReparadoresGetMonedaMontoManoObraParams,
  ServiciosReparadoresGetVehiculoParams,
  ServiciosReparadoresListMantenimientosParams,
  Vehiculo,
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
export const listServicioReparador = (
  params?: ListServicioReparadorParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ServicioReparadorCollectionResponseResponse>(
    {
      url: `/simaveh/ServiciosReparadores`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getListServicioReparadorQueryKey = (params?: ListServicioReparadorParams) => {
  return [`/simaveh/ServiciosReparadores`, ...(params ? [params] : [])] as const;
};

export const getListServicioReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof listServicioReparador>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListServicioReparadorParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listServicioReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListServicioReparadorQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listServicioReparador>>> = ({ signal }) =>
    listServicioReparador(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listServicioReparador>>,
    TError,
    TData
  >;
};

export type ListServicioReparadorQueryResult = NonNullable<Awaited<ReturnType<typeof listServicioReparador>>>;
export type ListServicioReparadorQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from ServiciosReparadores */
export function injectListServicioReparador<
  TData = Awaited<ReturnType<typeof listServicioReparador>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListServicioReparadorParams | (() => ListServicioReparadorParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listServicioReparador>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listServicioReparador>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListServicioReparadorQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createServicioReparador = (
  servicioReparadorEscritura: ServicioReparadorEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ServicioReparador>(
    {
      url: `/simaveh/ServiciosReparadores`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: servicioReparadorEscritura,
      signal,
    },
    options,
  );
};

export const getCreateServicioReparadorMutationKey = () => ['createServicioReparador'] as const;

export const getCreateServicioReparadorMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createServicioReparador>>,
      TError,
      CreateServicioReparadorMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createServicioReparador>>,
  TError,
  CreateServicioReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getCreateServicioReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createServicioReparador>>,
    CreateServicioReparadorMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createServicioReparador(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateServicioReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof createServicioReparador>>>;
export type CreateServicioReparadorMutationBody = ServicioReparadorEscritura;
export type CreateServicioReparadorMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateServicioReparadorMutationVariables = { data: ServicioReparadorEscritura };

/** @summary Add new entity to ServiciosReparadores */
export const injectCreateServicioReparador = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createServicioReparador>>,
    TError,
    CreateServicioReparadorMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createServicioReparador>>,
  TError,
  CreateServicioReparadorMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createServicioReparadorMutationOptions = getCreateServicioReparadorMutationOptions(http, options);

  return injectMutation(() => createServicioReparadorMutationOptions);
};
export const getServicioReparador = (
  id: number,
  params?: GetServicioReparadorParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ServicioReparador>(
    {
      url: `/simaveh/ServiciosReparadores(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetServicioReparadorQueryKey = (id: number, params?: GetServicioReparadorParams) => {
  return [`/simaveh/ServiciosReparadores(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetServicioReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof getServicioReparador>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetServicioReparadorParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getServicioReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetServicioReparadorQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getServicioReparador>>> = ({ signal }) =>
    getServicioReparador(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getServicioReparador>>,
    TError,
    TData
  >;
};

export type GetServicioReparadorQueryResult = NonNullable<Awaited<ReturnType<typeof getServicioReparador>>>;
export type GetServicioReparadorQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from ServiciosReparadores by key */
export function injectGetServicioReparador<
  TData = Awaited<ReturnType<typeof getServicioReparador>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetServicioReparadorParams | (() => GetServicioReparadorParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getServicioReparador>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getServicioReparador>>, TError, TData>>;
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
    return getGetServicioReparadorQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceServicioReparador = (
  id: number,
  servicioReparadorEscritura: ServicioReparadorEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ServiciosReparadores(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: servicioReparadorEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceServicioReparadorMutationKey = () => ['replaceServicioReparador'] as const;

export const getReplaceServicioReparadorMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceServicioReparador>>,
      TError,
      ReplaceServicioReparadorMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceServicioReparador>>,
  TError,
  ReplaceServicioReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceServicioReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceServicioReparador>>,
    ReplaceServicioReparadorMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceServicioReparador(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceServicioReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof replaceServicioReparador>>>;
export type ReplaceServicioReparadorMutationBody = ServicioReparadorEscritura;
export type ReplaceServicioReparadorMutationError = ErroresValidacion | void;
export type ReplaceServicioReparadorMutationVariables = { id: number; data: ServicioReparadorEscritura };

/** @summary Reemplaza un/a ServicioReparador existente (todas sus propiedades). */
export const injectReplaceServicioReparador = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceServicioReparador>>,
    TError,
    ReplaceServicioReparadorMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceServicioReparador>>,
  TError,
  ReplaceServicioReparadorMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceServicioReparadorMutationOptions = getReplaceServicioReparadorMutationOptions(http, options);

  return injectMutation(() => replaceServicioReparadorMutationOptions);
};
export const deleteServicioReparador = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/ServiciosReparadores(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteServicioReparadorMutationKey = () => ['deleteServicioReparador'] as const;

export const getDeleteServicioReparadorMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteServicioReparador>>,
      TError,
      DeleteServicioReparadorMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteServicioReparador>>,
  TError,
  DeleteServicioReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteServicioReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteServicioReparador>>,
    DeleteServicioReparadorMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteServicioReparador(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteServicioReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof deleteServicioReparador>>>;

export type DeleteServicioReparadorMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteServicioReparadorMutationVariables = { id: number };

/** @summary Delete entity from ServiciosReparadores */
export const injectDeleteServicioReparador = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteServicioReparador>>,
    TError,
    DeleteServicioReparadorMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteServicioReparador>>,
  TError,
  DeleteServicioReparadorMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteServicioReparadorMutationOptions = getDeleteServicioReparadorMutationOptions(http, options);

  return injectMutation(() => deleteServicioReparadorMutationOptions);
};
export const updateServicioReparador = (
  id: number,
  servicioReparadorEscritura: ServicioReparadorEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ServiciosReparadores(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: servicioReparadorEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateServicioReparadorMutationKey = () => ['updateServicioReparador'] as const;

export const getUpdateServicioReparadorMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateServicioReparador>>,
      TError,
      UpdateServicioReparadorMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateServicioReparador>>,
  TError,
  UpdateServicioReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateServicioReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateServicioReparador>>,
    UpdateServicioReparadorMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateServicioReparador(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateServicioReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof updateServicioReparador>>>;
export type UpdateServicioReparadorMutationBody = ServicioReparadorEscritura;
export type UpdateServicioReparadorMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateServicioReparadorMutationVariables = { id: number; data: ServicioReparadorEscritura };

/** @summary Update entity in ServiciosReparadores */
export const injectUpdateServicioReparador = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateServicioReparador>>,
    TError,
    UpdateServicioReparadorMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateServicioReparador>>,
  TError,
  UpdateServicioReparadorMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateServicioReparadorMutationOptions = getUpdateServicioReparadorMutationOptions(http, options);

  return injectMutation(() => updateServicioReparadorMutationOptions);
};
export const serviciosReparadoresGetEntidadReparadora = (
  id: number,
  params?: ServiciosReparadoresGetEntidadReparadoraParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EntidadReparadora>(
    {
      url: `/simaveh/ServiciosReparadores(${id})/EntidadReparadora`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getServiciosReparadoresGetEntidadReparadoraQueryKey = (
  id: number,
  params?: ServiciosReparadoresGetEntidadReparadoraParams,
) => {
  return [`/simaveh/ServiciosReparadores(${id})/EntidadReparadora`, ...(params ? [params] : [])] as const;
};

export const getServiciosReparadoresGetEntidadReparadoraQueryOptions = <
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ServiciosReparadoresGetEntidadReparadoraParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getServiciosReparadoresGetEntidadReparadoraQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>> = ({ signal }) =>
    serviciosReparadoresGetEntidadReparadora(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
    TError,
    TData
  >;
};

export type ServiciosReparadoresGetEntidadReparadoraQueryResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>
>;
export type ServiciosReparadoresGetEntidadReparadoraQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get EntidadReparadora from ServiciosReparadores */
export function injectServiciosReparadoresGetEntidadReparadora<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?:
    ServiciosReparadoresGetEntidadReparadoraParams | (() => ServiciosReparadoresGetEntidadReparadoraParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>, TError, TData>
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
    return getServiciosReparadoresGetEntidadReparadoraQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const serviciosReparadoresListMantenimientos = (
  id: number,
  params?: ServiciosReparadoresListMantenimientosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<MantenimientoCollectionResponseResponse>(
    {
      url: `/simaveh/ServiciosReparadores(${id})/Mantenimientos`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getServiciosReparadoresListMantenimientosQueryKey = (
  id: number,
  params?: ServiciosReparadoresListMantenimientosParams,
) => {
  return [`/simaveh/ServiciosReparadores(${id})/Mantenimientos`, ...(params ? [params] : [])] as const;
};

export const getServiciosReparadoresListMantenimientosQueryOptions = <
  TData = Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ServiciosReparadoresListMantenimientosParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getServiciosReparadoresListMantenimientosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>> = ({ signal }) =>
    serviciosReparadoresListMantenimientos(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>,
    TError,
    TData
  >;
};

export type ServiciosReparadoresListMantenimientosQueryResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>
>;
export type ServiciosReparadoresListMantenimientosQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Mantenimientos from ServiciosReparadores */
export function injectServiciosReparadoresListMantenimientos<
  TData = Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?:
    ServiciosReparadoresListMantenimientosParams | (() => ServiciosReparadoresListMantenimientosParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>, TError, TData>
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
    return getServiciosReparadoresListMantenimientosQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const serviciosReparadoresCreateMantenimientos = (
  id: number,
  mantenimientoEscritura: MantenimientoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Mantenimiento>(
    {
      url: `/simaveh/ServiciosReparadores(${id})/Mantenimientos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: mantenimientoEscritura,
      signal,
    },
    options,
  );
};

export const getServiciosReparadoresCreateMantenimientosMutationKey = () =>
  ['serviciosReparadoresCreateMantenimientos'] as const;

export const getServiciosReparadoresCreateMantenimientosMutationOptions = <
  TError = ErroresValidacion | void,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>,
      TError,
      ServiciosReparadoresCreateMantenimientosMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>,
  TError,
  ServiciosReparadoresCreateMantenimientosMutationVariables,
  TContext
> => {
  const mutationKey = getServiciosReparadoresCreateMantenimientosMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>,
    ServiciosReparadoresCreateMantenimientosMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return serviciosReparadoresCreateMantenimientos(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ServiciosReparadoresCreateMantenimientosMutationResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>
>;
export type ServiciosReparadoresCreateMantenimientosMutationBody = MantenimientoEscritura;
export type ServiciosReparadoresCreateMantenimientosMutationError = ErroresValidacion | void;
export type ServiciosReparadoresCreateMantenimientosMutationVariables = { id: number; data: MantenimientoEscritura };

/** @summary Crea un elemento de Mantenimientos ya vinculado a este/a ServicioReparador. */
export const injectServiciosReparadoresCreateMantenimientos = <
  TError = ErroresValidacion | void,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>,
    TError,
    ServiciosReparadoresCreateMantenimientosMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>,
  TError,
  ServiciosReparadoresCreateMantenimientosMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const serviciosReparadoresCreateMantenimientosMutationOptions =
    getServiciosReparadoresCreateMantenimientosMutationOptions(http, options);

  return injectMutation(() => serviciosReparadoresCreateMantenimientosMutationOptions);
};
export const serviciosReparadoresGetMonedaMontoManoObra = (
  id: number,
  params?: ServiciosReparadoresGetMonedaMontoManoObraParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Moneda>(
    {
      url: `/simaveh/ServiciosReparadores(${id})/MonedaMontoManoObra`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getServiciosReparadoresGetMonedaMontoManoObraQueryKey = (
  id: number,
  params?: ServiciosReparadoresGetMonedaMontoManoObraParams,
) => {
  return [`/simaveh/ServiciosReparadores(${id})/MonedaMontoManoObra`, ...(params ? [params] : [])] as const;
};

export const getServiciosReparadoresGetMonedaMontoManoObraQueryOptions = <
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ServiciosReparadoresGetMonedaMontoManoObraParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getServiciosReparadoresGetMonedaMontoManoObraQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>> = ({ signal }) =>
    serviciosReparadoresGetMonedaMontoManoObra(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
    TError,
    TData
  >;
};

export type ServiciosReparadoresGetMonedaMontoManoObraQueryResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>
>;
export type ServiciosReparadoresGetMonedaMontoManoObraQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get MonedaMontoManoObra from ServiciosReparadores */
export function injectServiciosReparadoresGetMonedaMontoManoObra<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?:
    | ServiciosReparadoresGetMonedaMontoManoObraParams
    | (() => ServiciosReparadoresGetMonedaMontoManoObraParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>, TError, TData>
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
    return getServiciosReparadoresGetMonedaMontoManoObraQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const serviciosReparadoresGetVehiculo = (
  id: number,
  params?: ServiciosReparadoresGetVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Vehiculo>(
    {
      url: `/simaveh/ServiciosReparadores(${id})/Vehiculo`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getServiciosReparadoresGetVehiculoQueryKey = (
  id: number,
  params?: ServiciosReparadoresGetVehiculoParams,
) => {
  return [`/simaveh/ServiciosReparadores(${id})/Vehiculo`, ...(params ? [params] : [])] as const;
};

export const getServiciosReparadoresGetVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ServiciosReparadoresGetVehiculoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getServiciosReparadoresGetVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>> = ({ signal }) =>
    serviciosReparadoresGetVehiculo(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>,
    TError,
    TData
  >;
};

export type ServiciosReparadoresGetVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>
>;
export type ServiciosReparadoresGetVehiculoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Vehiculo from ServiciosReparadores */
export function injectServiciosReparadoresGetVehiculo<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: ServiciosReparadoresGetVehiculoParams | (() => ServiciosReparadoresGetVehiculoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>, TError, TData>>;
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
    return getServiciosReparadoresGetVehiculoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const serviciosReparadoresUpdateRef = (
  id: number,
  navigationProperty: 'EntidadReparadora' | 'MonedaMontoManoObra' | 'Vehiculo',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ServiciosReparadores(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getServiciosReparadoresUpdateRefMutationKey = () => ['serviciosReparadoresUpdateRef'] as const;

export const getServiciosReparadoresUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>,
      TError,
      ServiciosReparadoresUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>,
  TError,
  ServiciosReparadoresUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getServiciosReparadoresUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>,
    ServiciosReparadoresUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return serviciosReparadoresUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ServiciosReparadoresUpdateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>
>;
export type ServiciosReparadoresUpdateRefMutationBody = ReferenceUpdate;
export type ServiciosReparadoresUpdateRefMutationError = ErroresValidacion | void;
export type ServiciosReparadoresUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'EntidadReparadora' | 'MonedaMontoManoObra' | 'Vehiculo';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de ServicioReparador. */
export const injectServiciosReparadoresUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>,
    TError,
    ServiciosReparadoresUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>,
  TError,
  ServiciosReparadoresUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const serviciosReparadoresUpdateRefMutationOptions = getServiciosReparadoresUpdateRefMutationOptions(http, options);

  return injectMutation(() => serviciosReparadoresUpdateRefMutationOptions);
};
export const serviciosReparadoresCreateRef = (
  id: number,
  navigationProperty: 'Mantenimientos',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ServiciosReparadores(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getServiciosReparadoresCreateRefMutationKey = () => ['serviciosReparadoresCreateRef'] as const;

export const getServiciosReparadoresCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>,
      TError,
      ServiciosReparadoresCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>,
  TError,
  ServiciosReparadoresCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getServiciosReparadoresCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>,
    ServiciosReparadoresCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return serviciosReparadoresCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ServiciosReparadoresCreateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>
>;
export type ServiciosReparadoresCreateRefMutationBody = ReferenceCreate;
export type ServiciosReparadoresCreateRefMutationError = ErroresValidacion | void;
export type ServiciosReparadoresCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Mantenimientos';
  data: ReferenceCreate;
};

/** @summary Agrega una entidad existente a una coleccion de ServicioReparador. */
export const injectServiciosReparadoresCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>,
    TError,
    ServiciosReparadoresCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>,
  TError,
  ServiciosReparadoresCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const serviciosReparadoresCreateRefMutationOptions = getServiciosReparadoresCreateRefMutationOptions(http, options);

  return injectMutation(() => serviciosReparadoresCreateRefMutationOptions);
};
