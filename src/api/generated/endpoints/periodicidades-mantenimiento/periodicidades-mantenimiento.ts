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
  GetPeriodicidadMantenimientoParams,
  ListPeriodicidadMantenimientoParams,
  ModeloVehiculo,
  PeriodicidadMantenimiento,
  PeriodicidadMantenimientoCollectionResponseResponse,
  PeriodicidadMantenimientoEscritura,
  PeriodicidadesMantenimientoGetModeloVehiculoParams,
  PeriodicidadesMantenimientoGetRepuestoParams,
  ReferenceUpdate,
  Repuesto,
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
export const listPeriodicidadMantenimiento = (
  params?: ListPeriodicidadMantenimientoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PeriodicidadMantenimientoCollectionResponseResponse>(
    {
      url: `/simaveh/PeriodicidadesMantenimiento`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getListPeriodicidadMantenimientoQueryKey = (params?: ListPeriodicidadMantenimientoParams) => {
  return [`/simaveh/PeriodicidadesMantenimiento`, ...(params ? [params] : [])] as const;
};

export const getListPeriodicidadMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListPeriodicidadMantenimientoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListPeriodicidadMantenimientoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>> = ({ signal }) =>
    listPeriodicidadMantenimiento(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
    TError,
    TData
  >;
};

export type ListPeriodicidadMantenimientoQueryResult = NonNullable<
  Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>
>;
export type ListPeriodicidadMantenimientoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from PeriodicidadesMantenimiento */
export function injectListPeriodicidadMantenimiento<
  TData = Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListPeriodicidadMantenimientoParams | (() => ListPeriodicidadMantenimientoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListPeriodicidadMantenimientoQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createPeriodicidadMantenimiento = (
  periodicidadMantenimientoEscritura: PeriodicidadMantenimientoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PeriodicidadMantenimiento>(
    {
      url: `/simaveh/PeriodicidadesMantenimiento`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: periodicidadMantenimientoEscritura,
      signal,
    },
    options,
  );
};

export const getCreatePeriodicidadMantenimientoMutationKey = () => ['createPeriodicidadMantenimiento'] as const;

export const getCreatePeriodicidadMantenimientoMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>,
      TError,
      CreatePeriodicidadMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>,
  TError,
  CreatePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getCreatePeriodicidadMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>,
    CreatePeriodicidadMantenimientoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createPeriodicidadMantenimiento(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreatePeriodicidadMantenimientoMutationResult = NonNullable<
  Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>
>;
export type CreatePeriodicidadMantenimientoMutationBody = PeriodicidadMantenimientoEscritura;
export type CreatePeriodicidadMantenimientoMutationError = ErroresValidacion | void | ErrorResponse;
export type CreatePeriodicidadMantenimientoMutationVariables = { data: PeriodicidadMantenimientoEscritura };

/** @summary Add new entity to PeriodicidadesMantenimiento */
export const injectCreatePeriodicidadMantenimiento = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>,
    TError,
    CreatePeriodicidadMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>,
  TError,
  CreatePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createPeriodicidadMantenimientoMutationOptions = getCreatePeriodicidadMantenimientoMutationOptions(
    http,
    options,
  );

  return injectMutation(() => createPeriodicidadMantenimientoMutationOptions);
};
export const getPeriodicidadMantenimiento = (
  id: number,
  params?: GetPeriodicidadMantenimientoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PeriodicidadMantenimiento>(
    {
      url: `/simaveh/PeriodicidadesMantenimiento(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetPeriodicidadMantenimientoQueryKey = (id: number, params?: GetPeriodicidadMantenimientoParams) => {
  return [`/simaveh/PeriodicidadesMantenimiento(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetPeriodicidadMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetPeriodicidadMantenimientoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetPeriodicidadMantenimientoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>> = ({ signal }) =>
    getPeriodicidadMantenimiento(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>,
    TError,
    TData
  >;
};

export type GetPeriodicidadMantenimientoQueryResult = NonNullable<
  Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>
>;
export type GetPeriodicidadMantenimientoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from PeriodicidadesMantenimiento by key */
export function injectGetPeriodicidadMantenimiento<
  TData = Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetPeriodicidadMantenimientoParams | (() => GetPeriodicidadMantenimientoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>, TError, TData>>;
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
    return getGetPeriodicidadMantenimientoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replacePeriodicidadMantenimiento = (
  id: number,
  periodicidadMantenimientoEscritura: PeriodicidadMantenimientoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PeriodicidadesMantenimiento(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: periodicidadMantenimientoEscritura,
      signal,
    },
    options,
  );
};

export const getReplacePeriodicidadMantenimientoMutationKey = () => ['replacePeriodicidadMantenimiento'] as const;

export const getReplacePeriodicidadMantenimientoMutationOptions = <
  TError = ErroresValidacion | void,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>,
      TError,
      ReplacePeriodicidadMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>,
  TError,
  ReplacePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getReplacePeriodicidadMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>,
    ReplacePeriodicidadMantenimientoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replacePeriodicidadMantenimiento(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplacePeriodicidadMantenimientoMutationResult = NonNullable<
  Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>
>;
export type ReplacePeriodicidadMantenimientoMutationBody = PeriodicidadMantenimientoEscritura;
export type ReplacePeriodicidadMantenimientoMutationError = ErroresValidacion | void;
export type ReplacePeriodicidadMantenimientoMutationVariables = {
  id: number;
  data: PeriodicidadMantenimientoEscritura;
};

/** @summary Reemplaza un/a PeriodicidadMantenimiento existente (todas sus propiedades). */
export const injectReplacePeriodicidadMantenimiento = <
  TError = ErroresValidacion | void,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>,
    TError,
    ReplacePeriodicidadMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>,
  TError,
  ReplacePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replacePeriodicidadMantenimientoMutationOptions = getReplacePeriodicidadMantenimientoMutationOptions(
    http,
    options,
  );

  return injectMutation(() => replacePeriodicidadMantenimientoMutationOptions);
};
export const deletePeriodicidadMantenimiento = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/PeriodicidadesMantenimiento(${id})`, method: 'DELETE', signal }, options);
};

export const getDeletePeriodicidadMantenimientoMutationKey = () => ['deletePeriodicidadMantenimiento'] as const;

export const getDeletePeriodicidadMantenimientoMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>,
      TError,
      DeletePeriodicidadMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>,
  TError,
  DeletePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getDeletePeriodicidadMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>,
    DeletePeriodicidadMantenimientoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deletePeriodicidadMantenimiento(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeletePeriodicidadMantenimientoMutationResult = NonNullable<
  Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>
>;

export type DeletePeriodicidadMantenimientoMutationError = void | ErroresValidacion | ErrorResponse;
export type DeletePeriodicidadMantenimientoMutationVariables = { id: number };

/** @summary Delete entity from PeriodicidadesMantenimiento */
export const injectDeletePeriodicidadMantenimiento = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>,
    TError,
    DeletePeriodicidadMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>,
  TError,
  DeletePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deletePeriodicidadMantenimientoMutationOptions = getDeletePeriodicidadMantenimientoMutationOptions(
    http,
    options,
  );

  return injectMutation(() => deletePeriodicidadMantenimientoMutationOptions);
};
export const updatePeriodicidadMantenimiento = (
  id: number,
  periodicidadMantenimientoEscritura: PeriodicidadMantenimientoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PeriodicidadesMantenimiento(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: periodicidadMantenimientoEscritura,
      signal,
    },
    options,
  );
};

export const getUpdatePeriodicidadMantenimientoMutationKey = () => ['updatePeriodicidadMantenimiento'] as const;

export const getUpdatePeriodicidadMantenimientoMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>,
      TError,
      UpdatePeriodicidadMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>,
  TError,
  UpdatePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdatePeriodicidadMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>,
    UpdatePeriodicidadMantenimientoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updatePeriodicidadMantenimiento(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdatePeriodicidadMantenimientoMutationResult = NonNullable<
  Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>
>;
export type UpdatePeriodicidadMantenimientoMutationBody = PeriodicidadMantenimientoEscritura;
export type UpdatePeriodicidadMantenimientoMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdatePeriodicidadMantenimientoMutationVariables = { id: number; data: PeriodicidadMantenimientoEscritura };

/** @summary Update entity in PeriodicidadesMantenimiento */
export const injectUpdatePeriodicidadMantenimiento = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>,
    TError,
    UpdatePeriodicidadMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>,
  TError,
  UpdatePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updatePeriodicidadMantenimientoMutationOptions = getUpdatePeriodicidadMantenimientoMutationOptions(
    http,
    options,
  );

  return injectMutation(() => updatePeriodicidadMantenimientoMutationOptions);
};
export const periodicidadesMantenimientoGetModeloVehiculo = (
  id: number,
  params?: PeriodicidadesMantenimientoGetModeloVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculo>(
    {
      url: `/simaveh/PeriodicidadesMantenimiento(${id})/ModeloVehiculo`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getPeriodicidadesMantenimientoGetModeloVehiculoQueryKey = (
  id: number,
  params?: PeriodicidadesMantenimientoGetModeloVehiculoParams,
) => {
  return [`/simaveh/PeriodicidadesMantenimiento(${id})/ModeloVehiculo`, ...(params ? [params] : [])] as const;
};

export const getPeriodicidadesMantenimientoGetModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: PeriodicidadesMantenimientoGetModeloVehiculoParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getPeriodicidadesMantenimientoGetModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>> = ({
    signal,
  }) => periodicidadesMantenimientoGetModeloVehiculo(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
    TError,
    TData
  >;
};

export type PeriodicidadesMantenimientoGetModeloVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>
>;
export type PeriodicidadesMantenimientoGetModeloVehiculoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get ModeloVehiculo from PeriodicidadesMantenimiento */
export function injectPeriodicidadesMantenimientoGetModeloVehiculo<
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?:
    | PeriodicidadesMantenimientoGetModeloVehiculoParams
    | (() => PeriodicidadesMantenimientoGetModeloVehiculoParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>, TError, TData>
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
    return getPeriodicidadesMantenimientoGetModeloVehiculoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const periodicidadesMantenimientoGetRepuesto = (
  id: number,
  params?: PeriodicidadesMantenimientoGetRepuestoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Repuesto>(
    {
      url: `/simaveh/PeriodicidadesMantenimiento(${id})/Repuesto`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getPeriodicidadesMantenimientoGetRepuestoQueryKey = (
  id: number,
  params?: PeriodicidadesMantenimientoGetRepuestoParams,
) => {
  return [`/simaveh/PeriodicidadesMantenimiento(${id})/Repuesto`, ...(params ? [params] : [])] as const;
};

export const getPeriodicidadesMantenimientoGetRepuestoQueryOptions = <
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: PeriodicidadesMantenimientoGetRepuestoParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getPeriodicidadesMantenimientoGetRepuestoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>> = ({ signal }) =>
    periodicidadesMantenimientoGetRepuesto(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>,
    TError,
    TData
  >;
};

export type PeriodicidadesMantenimientoGetRepuestoQueryResult = NonNullable<
  Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>
>;
export type PeriodicidadesMantenimientoGetRepuestoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Repuesto from PeriodicidadesMantenimiento */
export function injectPeriodicidadesMantenimientoGetRepuesto<
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?:
    PeriodicidadesMantenimientoGetRepuestoParams | (() => PeriodicidadesMantenimientoGetRepuestoParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>, TError, TData>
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
    return getPeriodicidadesMantenimientoGetRepuestoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const periodicidadesMantenimientoUpdateRef = (
  id: number,
  navigationProperty: 'ModeloVehiculo' | 'Repuesto',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PeriodicidadesMantenimiento(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getPeriodicidadesMantenimientoUpdateRefMutationKey = () =>
  ['periodicidadesMantenimientoUpdateRef'] as const;

export const getPeriodicidadesMantenimientoUpdateRefMutationOptions = <
  TError = ErroresValidacion | void,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>,
      TError,
      PeriodicidadesMantenimientoUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>,
  TError,
  PeriodicidadesMantenimientoUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPeriodicidadesMantenimientoUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>,
    PeriodicidadesMantenimientoUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return periodicidadesMantenimientoUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type PeriodicidadesMantenimientoUpdateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>
>;
export type PeriodicidadesMantenimientoUpdateRefMutationBody = ReferenceUpdate;
export type PeriodicidadesMantenimientoUpdateRefMutationError = ErroresValidacion | void;
export type PeriodicidadesMantenimientoUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'ModeloVehiculo' | 'Repuesto';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de PeriodicidadMantenimiento. */
export const injectPeriodicidadesMantenimientoUpdateRef = <
  TError = ErroresValidacion | void,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>,
    TError,
    PeriodicidadesMantenimientoUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>,
  TError,
  PeriodicidadesMantenimientoUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const periodicidadesMantenimientoUpdateRefMutationOptions = getPeriodicidadesMantenimientoUpdateRefMutationOptions(
    http,
    options,
  );

  return injectMutation(() => periodicidadesMantenimientoUpdateRefMutationOptions);
};
