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
  GetRepuestoParams,
  KitCollectionResponseResponse,
  ListRepuestoParams,
  Marca,
  ModeloVehiculoCollectionResponseResponse,
  PeriodicidadMantenimientoCollectionResponseResponse,
  ReferenceCreate,
  ReferenceUpdate,
  Repuesto,
  RepuestoCollectionResponseResponse,
  RepuestoEscritura,
  RepuestosGetMarcaParams,
  RepuestosGetTargetMantenimientoParams,
  RepuestosListKitsParams,
  RepuestosListPeriodicidadesMantenimientoParams,
  RepuestosListRecomendacionesModeloVehiculoParams,
  TargetMantenimiento,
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
export const listRepuesto = (
  params?: ListRepuestoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<RepuestoCollectionResponseResponse>(
    { url: `/simaveh/Repuestos`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListRepuestoQueryKey = (params?: ListRepuestoParams) => {
  return [`/simaveh/Repuestos`, ...(params ? [params] : [])] as const;
};

export const getListRepuestoQueryOptions = <
  TData = Awaited<ReturnType<typeof listRepuesto>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListRepuestoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listRepuesto>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListRepuestoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listRepuesto>>> = ({ signal }) =>
    listRepuesto(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listRepuesto>>,
    TError,
    TData
  >;
};

export type ListRepuestoQueryResult = NonNullable<Awaited<ReturnType<typeof listRepuesto>>>;
export type ListRepuestoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Repuestos */
export function injectListRepuesto<
  TData = Awaited<ReturnType<typeof listRepuesto>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListRepuestoParams | (() => ListRepuestoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listRepuesto>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listRepuesto>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListRepuestoQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createRepuesto = (
  repuestoEscritura: RepuestoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Repuesto>(
    {
      url: `/simaveh/Repuestos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: repuestoEscritura,
      signal,
    },
    options,
  );
};

export const getCreateRepuestoMutationKey = () => ['createRepuesto'] as const;

export const getCreateRepuestoMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createRepuesto>>,
      TError,
      CreateRepuestoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createRepuesto>>,
  TError,
  CreateRepuestoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateRepuestoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createRepuesto>>, CreateRepuestoMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createRepuesto(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateRepuestoMutationResult = NonNullable<Awaited<ReturnType<typeof createRepuesto>>>;
export type CreateRepuestoMutationBody = RepuestoEscritura;
export type CreateRepuestoMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateRepuestoMutationVariables = { data: RepuestoEscritura };

/** @summary Add new entity to Repuestos */
export const injectCreateRepuesto = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createRepuesto>>,
    TError,
    CreateRepuestoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createRepuesto>>,
  TError,
  CreateRepuestoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createRepuestoMutationOptions = getCreateRepuestoMutationOptions(http, options);

  return injectMutation(() => createRepuestoMutationOptions);
};
export const getRepuesto = (
  id: number,
  params?: GetRepuestoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Repuesto>(
    {
      url: `/simaveh/Repuestos(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetRepuestoQueryKey = (id: number, params?: GetRepuestoParams) => {
  return [`/simaveh/Repuestos(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetRepuestoQueryOptions = <
  TData = Awaited<ReturnType<typeof getRepuesto>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetRepuestoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getRepuesto>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetRepuestoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getRepuesto>>> = ({ signal }) =>
    getRepuesto(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getRepuesto>>,
    TError,
    TData
  >;
};

export type GetRepuestoQueryResult = NonNullable<Awaited<ReturnType<typeof getRepuesto>>>;
export type GetRepuestoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Repuestos by key */
export function injectGetRepuesto<
  TData = Awaited<ReturnType<typeof getRepuesto>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetRepuestoParams | (() => GetRepuestoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getRepuesto>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getRepuesto>>, TError, TData>>;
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
    return getGetRepuestoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceRepuesto = (
  id: number,
  repuestoEscritura: RepuestoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Repuestos(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: repuestoEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceRepuestoMutationKey = () => ['replaceRepuesto'] as const;

export const getReplaceRepuestoMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceRepuesto>>,
      TError,
      ReplaceRepuestoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceRepuesto>>,
  TError,
  ReplaceRepuestoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceRepuestoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceRepuesto>>, ReplaceRepuestoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceRepuesto(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceRepuestoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceRepuesto>>>;
export type ReplaceRepuestoMutationBody = RepuestoEscritura;
export type ReplaceRepuestoMutationError = ErroresValidacion | void;
export type ReplaceRepuestoMutationVariables = { id: number; data: RepuestoEscritura };

/** @summary Reemplaza un/a Repuesto existente (todas sus propiedades). */
export const injectReplaceRepuesto = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceRepuesto>>,
    TError,
    ReplaceRepuestoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceRepuesto>>,
  TError,
  ReplaceRepuestoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceRepuestoMutationOptions = getReplaceRepuestoMutationOptions(http, options);

  return injectMutation(() => replaceRepuestoMutationOptions);
};
export const deleteRepuesto = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Repuestos(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteRepuestoMutationKey = () => ['deleteRepuesto'] as const;

export const getDeleteRepuestoMutationOptions = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteRepuesto>>,
      TError,
      DeleteRepuestoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteRepuesto>>,
  TError,
  DeleteRepuestoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteRepuestoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteRepuesto>>, DeleteRepuestoMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteRepuesto(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteRepuestoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteRepuesto>>>;

export type DeleteRepuestoMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteRepuestoMutationVariables = { id: number };

/** @summary Delete entity from Repuestos */
export const injectDeleteRepuesto = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteRepuesto>>,
    TError,
    DeleteRepuestoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteRepuesto>>,
  TError,
  DeleteRepuestoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteRepuestoMutationOptions = getDeleteRepuestoMutationOptions(http, options);

  return injectMutation(() => deleteRepuestoMutationOptions);
};
export const updateRepuesto = (
  id: number,
  repuestoEscritura: RepuestoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Repuestos(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: repuestoEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateRepuestoMutationKey = () => ['updateRepuesto'] as const;

export const getUpdateRepuestoMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateRepuesto>>,
      TError,
      UpdateRepuestoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateRepuesto>>,
  TError,
  UpdateRepuestoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateRepuestoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateRepuesto>>, UpdateRepuestoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateRepuesto(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateRepuestoMutationResult = NonNullable<Awaited<ReturnType<typeof updateRepuesto>>>;
export type UpdateRepuestoMutationBody = RepuestoEscritura;
export type UpdateRepuestoMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateRepuestoMutationVariables = { id: number; data: RepuestoEscritura };

/** @summary Update entity in Repuestos */
export const injectUpdateRepuesto = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateRepuesto>>,
    TError,
    UpdateRepuestoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateRepuesto>>,
  TError,
  UpdateRepuestoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateRepuestoMutationOptions = getUpdateRepuestoMutationOptions(http, options);

  return injectMutation(() => updateRepuestoMutationOptions);
};
export const repuestosListKits = (
  id: number,
  params?: RepuestosListKitsParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<KitCollectionResponseResponse>(
    {
      url: `/simaveh/Repuestos(${id})/Kits`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getRepuestosListKitsQueryKey = (id: number, params?: RepuestosListKitsParams) => {
  return [`/simaveh/Repuestos(${id})/Kits`, ...(params ? [params] : [])] as const;
};

export const getRepuestosListKitsQueryOptions = <
  TData = Awaited<ReturnType<typeof repuestosListKits>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: RepuestosListKitsParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof repuestosListKits>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getRepuestosListKitsQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof repuestosListKits>>> = ({ signal }) =>
    repuestosListKits(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof repuestosListKits>>,
    TError,
    TData
  >;
};

export type RepuestosListKitsQueryResult = NonNullable<Awaited<ReturnType<typeof repuestosListKits>>>;
export type RepuestosListKitsQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Kits from Repuestos */
export function injectRepuestosListKits<
  TData = Awaited<ReturnType<typeof repuestosListKits>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: RepuestosListKitsParams | (() => RepuestosListKitsParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof repuestosListKits>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof repuestosListKits>>, TError, TData>>;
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
    return getRepuestosListKitsQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const repuestosGetMarca = (
  id: number,
  params?: RepuestosGetMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Marca>(
    {
      url: `/simaveh/Repuestos(${id})/Marca`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getRepuestosGetMarcaQueryKey = (id: number, params?: RepuestosGetMarcaParams) => {
  return [`/simaveh/Repuestos(${id})/Marca`, ...(params ? [params] : [])] as const;
};

export const getRepuestosGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof repuestosGetMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: RepuestosGetMarcaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof repuestosGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getRepuestosGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof repuestosGetMarca>>> = ({ signal }) =>
    repuestosGetMarca(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof repuestosGetMarca>>,
    TError,
    TData
  >;
};

export type RepuestosGetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof repuestosGetMarca>>>;
export type RepuestosGetMarcaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Marca from Repuestos */
export function injectRepuestosGetMarca<
  TData = Awaited<ReturnType<typeof repuestosGetMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: RepuestosGetMarcaParams | (() => RepuestosGetMarcaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof repuestosGetMarca>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof repuestosGetMarca>>, TError, TData>>;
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
    return getRepuestosGetMarcaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const repuestosListPeriodicidadesMantenimiento = (
  id: number,
  params?: RepuestosListPeriodicidadesMantenimientoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PeriodicidadMantenimientoCollectionResponseResponse>(
    {
      url: `/simaveh/Repuestos(${id})/PeriodicidadesMantenimiento`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getRepuestosListPeriodicidadesMantenimientoQueryKey = (
  id: number,
  params?: RepuestosListPeriodicidadesMantenimientoParams,
) => {
  return [`/simaveh/Repuestos(${id})/PeriodicidadesMantenimiento`, ...(params ? [params] : [])] as const;
};

export const getRepuestosListPeriodicidadesMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: RepuestosListPeriodicidadesMantenimientoParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getRepuestosListPeriodicidadesMantenimientoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>> = ({ signal }) =>
    repuestosListPeriodicidadesMantenimiento(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
    TError,
    TData
  >;
};

export type RepuestosListPeriodicidadesMantenimientoQueryResult = NonNullable<
  Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>
>;
export type RepuestosListPeriodicidadesMantenimientoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get PeriodicidadesMantenimiento from Repuestos */
export function injectRepuestosListPeriodicidadesMantenimiento<
  TData = Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?:
    RepuestosListPeriodicidadesMantenimientoParams | (() => RepuestosListPeriodicidadesMantenimientoParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>, TError, TData>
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
    return getRepuestosListPeriodicidadesMantenimientoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const repuestosListRecomendacionesModeloVehiculo = (
  id: number,
  params?: RepuestosListRecomendacionesModeloVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculoCollectionResponseResponse>(
    {
      url: `/simaveh/Repuestos(${id})/RecomendacionesModeloVehiculo`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getRepuestosListRecomendacionesModeloVehiculoQueryKey = (
  id: number,
  params?: RepuestosListRecomendacionesModeloVehiculoParams,
) => {
  return [`/simaveh/Repuestos(${id})/RecomendacionesModeloVehiculo`, ...(params ? [params] : [])] as const;
};

export const getRepuestosListRecomendacionesModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: RepuestosListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getRepuestosListRecomendacionesModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>> = ({ signal }) =>
    repuestosListRecomendacionesModeloVehiculo(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
    TError,
    TData
  >;
};

export type RepuestosListRecomendacionesModeloVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>
>;
export type RepuestosListRecomendacionesModeloVehiculoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get RecomendacionesModeloVehiculo from Repuestos */
export function injectRepuestosListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?:
    | RepuestosListRecomendacionesModeloVehiculoParams
    | (() => RepuestosListRecomendacionesModeloVehiculoParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>, TError, TData>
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
    return getRepuestosListRecomendacionesModeloVehiculoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const repuestosGetTargetMantenimiento = (
  id: number,
  params?: RepuestosGetTargetMantenimientoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TargetMantenimiento>(
    {
      url: `/simaveh/Repuestos(${id})/TargetMantenimiento`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getRepuestosGetTargetMantenimientoQueryKey = (
  id: number,
  params?: RepuestosGetTargetMantenimientoParams,
) => {
  return [`/simaveh/Repuestos(${id})/TargetMantenimiento`, ...(params ? [params] : [])] as const;
};

export const getRepuestosGetTargetMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: RepuestosGetTargetMantenimientoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getRepuestosGetTargetMantenimientoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>> = ({ signal }) =>
    repuestosGetTargetMantenimiento(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>,
    TError,
    TData
  >;
};

export type RepuestosGetTargetMantenimientoQueryResult = NonNullable<
  Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>
>;
export type RepuestosGetTargetMantenimientoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get TargetMantenimiento from Repuestos */
export function injectRepuestosGetTargetMantenimiento<
  TData = Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: RepuestosGetTargetMantenimientoParams | (() => RepuestosGetTargetMantenimientoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>, TError, TData>>;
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
    return getRepuestosGetTargetMantenimientoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const repuestosDeleteRef = (
  id: number,
  navigationProperty: 'Kits' | 'PeriodicidadesMantenimiento' | 'RecomendacionesModeloVehiculo',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/Repuestos(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getRepuestosDeleteRefMutationKey = () => ['repuestosDeleteRef'] as const;

export const getRepuestosDeleteRefMutationOptions = <TError = void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof repuestosDeleteRef>>,
      TError,
      RepuestosDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof repuestosDeleteRef>>,
  TError,
  RepuestosDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getRepuestosDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof repuestosDeleteRef>>,
    RepuestosDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return repuestosDeleteRef(id, navigationProperty, idRelacionado, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type RepuestosDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof repuestosDeleteRef>>>;

export type RepuestosDeleteRefMutationError = void;
export type RepuestosDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'Kits' | 'PeriodicidadesMantenimiento' | 'RecomendacionesModeloVehiculo';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de Repuesto. */
export const injectRepuestosDeleteRef = <TError = void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof repuestosDeleteRef>>,
    TError,
    RepuestosDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof repuestosDeleteRef>>,
  TError,
  RepuestosDeleteRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const repuestosDeleteRefMutationOptions = getRepuestosDeleteRefMutationOptions(http, options);

  return injectMutation(() => repuestosDeleteRefMutationOptions);
};
export const repuestosUpdateRef = (
  id: number,
  navigationProperty: 'Marca' | 'TargetMantenimiento',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Repuestos(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getRepuestosUpdateRefMutationKey = () => ['repuestosUpdateRef'] as const;

export const getRepuestosUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof repuestosUpdateRef>>,
      TError,
      RepuestosUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof repuestosUpdateRef>>,
  TError,
  RepuestosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getRepuestosUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof repuestosUpdateRef>>,
    RepuestosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return repuestosUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type RepuestosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof repuestosUpdateRef>>>;
export type RepuestosUpdateRefMutationBody = ReferenceUpdate;
export type RepuestosUpdateRefMutationError = ErroresValidacion | void;
export type RepuestosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Marca' | 'TargetMantenimiento';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Repuesto. */
export const injectRepuestosUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof repuestosUpdateRef>>,
    TError,
    RepuestosUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof repuestosUpdateRef>>,
  TError,
  RepuestosUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const repuestosUpdateRefMutationOptions = getRepuestosUpdateRefMutationOptions(http, options);

  return injectMutation(() => repuestosUpdateRefMutationOptions);
};
export const repuestosCreateRef = (
  id: number,
  navigationProperty: 'Kits' | 'PeriodicidadesMantenimiento' | 'RecomendacionesModeloVehiculo',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Repuestos(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getRepuestosCreateRefMutationKey = () => ['repuestosCreateRef'] as const;

export const getRepuestosCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof repuestosCreateRef>>,
      TError,
      RepuestosCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof repuestosCreateRef>>,
  TError,
  RepuestosCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getRepuestosCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof repuestosCreateRef>>,
    RepuestosCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return repuestosCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type RepuestosCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof repuestosCreateRef>>>;
export type RepuestosCreateRefMutationBody = ReferenceCreate;
export type RepuestosCreateRefMutationError = ErroresValidacion | void;
export type RepuestosCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Kits' | 'PeriodicidadesMantenimiento' | 'RecomendacionesModeloVehiculo';
  data: ReferenceCreate;
};

/** @summary Agrega una entidad existente a una coleccion de Repuesto. */
export const injectRepuestosCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof repuestosCreateRef>>,
    TError,
    RepuestosCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof repuestosCreateRef>>,
  TError,
  RepuestosCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const repuestosCreateRefMutationOptions = getRepuestosCreateRefMutationOptions(http, options);

  return injectMutation(() => repuestosCreateRefMutationOptions);
};
