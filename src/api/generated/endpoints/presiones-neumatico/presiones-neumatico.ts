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
  GetPresionNeumaticoParams,
  ListPresionNeumaticoParams,
  ModeloVehiculoCollectionResponseResponse,
  Neumatico,
  PresionNeumatico,
  PresionNeumaticoCollectionResponseResponse,
  PresionNeumaticoEscritura,
  PresionesNeumaticoGetNeumaticoParams,
  PresionesNeumaticoListRecomendacionesModeloVehiculoParams,
  ReferenceCreate,
  ReferenceUpdate,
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
export const listPresionNeumatico = (
  params?: ListPresionNeumaticoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PresionNeumaticoCollectionResponseResponse>(
    {
      url: `/simaveh/PresionesNeumatico`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getListPresionNeumaticoQueryKey = (params?: ListPresionNeumaticoParams) => {
  return [`/simaveh/PresionesNeumatico`, ...(params ? [params] : [])] as const;
};

export const getListPresionNeumaticoQueryOptions = <
  TData = Awaited<ReturnType<typeof listPresionNeumatico>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListPresionNeumaticoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listPresionNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListPresionNeumaticoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listPresionNeumatico>>> = ({ signal }) =>
    listPresionNeumatico(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listPresionNeumatico>>,
    TError,
    TData
  >;
};

export type ListPresionNeumaticoQueryResult = NonNullable<Awaited<ReturnType<typeof listPresionNeumatico>>>;
export type ListPresionNeumaticoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from PresionesNeumatico */
export function injectListPresionNeumatico<
  TData = Awaited<ReturnType<typeof listPresionNeumatico>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListPresionNeumaticoParams | (() => ListPresionNeumaticoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listPresionNeumatico>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listPresionNeumatico>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListPresionNeumaticoQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createPresionNeumatico = (
  presionNeumaticoEscritura: PresionNeumaticoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PresionNeumatico>(
    {
      url: `/simaveh/PresionesNeumatico`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: presionNeumaticoEscritura,
      signal,
    },
    options,
  );
};

export const getCreatePresionNeumaticoMutationKey = () => ['createPresionNeumatico'] as const;

export const getCreatePresionNeumaticoMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createPresionNeumatico>>,
      TError,
      CreatePresionNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createPresionNeumatico>>,
  TError,
  CreatePresionNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getCreatePresionNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createPresionNeumatico>>,
    CreatePresionNeumaticoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createPresionNeumatico(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreatePresionNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof createPresionNeumatico>>>;
export type CreatePresionNeumaticoMutationBody = PresionNeumaticoEscritura;
export type CreatePresionNeumaticoMutationError = ErroresValidacion | void | ErrorResponse;
export type CreatePresionNeumaticoMutationVariables = { data: PresionNeumaticoEscritura };

/** @summary Add new entity to PresionesNeumatico */
export const injectCreatePresionNeumatico = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createPresionNeumatico>>,
    TError,
    CreatePresionNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createPresionNeumatico>>,
  TError,
  CreatePresionNeumaticoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createPresionNeumaticoMutationOptions = getCreatePresionNeumaticoMutationOptions(http, options);

  return injectMutation(() => createPresionNeumaticoMutationOptions);
};
export const getPresionNeumatico = (
  id: number,
  params?: GetPresionNeumaticoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PresionNeumatico>(
    {
      url: `/simaveh/PresionesNeumatico(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetPresionNeumaticoQueryKey = (id: number, params?: GetPresionNeumaticoParams) => {
  return [`/simaveh/PresionesNeumatico(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetPresionNeumaticoQueryOptions = <
  TData = Awaited<ReturnType<typeof getPresionNeumatico>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetPresionNeumaticoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getPresionNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetPresionNeumaticoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPresionNeumatico>>> = ({ signal }) =>
    getPresionNeumatico(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getPresionNeumatico>>,
    TError,
    TData
  >;
};

export type GetPresionNeumaticoQueryResult = NonNullable<Awaited<ReturnType<typeof getPresionNeumatico>>>;
export type GetPresionNeumaticoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from PresionesNeumatico by key */
export function injectGetPresionNeumatico<
  TData = Awaited<ReturnType<typeof getPresionNeumatico>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetPresionNeumaticoParams | (() => GetPresionNeumaticoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getPresionNeumatico>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getPresionNeumatico>>, TError, TData>>;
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
    return getGetPresionNeumaticoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replacePresionNeumatico = (
  id: number,
  presionNeumaticoEscritura: PresionNeumaticoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PresionesNeumatico(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: presionNeumaticoEscritura,
      signal,
    },
    options,
  );
};

export const getReplacePresionNeumaticoMutationKey = () => ['replacePresionNeumatico'] as const;

export const getReplacePresionNeumaticoMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replacePresionNeumatico>>,
      TError,
      ReplacePresionNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replacePresionNeumatico>>,
  TError,
  ReplacePresionNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getReplacePresionNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replacePresionNeumatico>>,
    ReplacePresionNeumaticoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replacePresionNeumatico(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplacePresionNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof replacePresionNeumatico>>>;
export type ReplacePresionNeumaticoMutationBody = PresionNeumaticoEscritura;
export type ReplacePresionNeumaticoMutationError = ErroresValidacion | void;
export type ReplacePresionNeumaticoMutationVariables = { id: number; data: PresionNeumaticoEscritura };

/** @summary Reemplaza un/a PresionNeumatico existente (todas sus propiedades). */
export const injectReplacePresionNeumatico = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replacePresionNeumatico>>,
    TError,
    ReplacePresionNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replacePresionNeumatico>>,
  TError,
  ReplacePresionNeumaticoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replacePresionNeumaticoMutationOptions = getReplacePresionNeumaticoMutationOptions(http, options);

  return injectMutation(() => replacePresionNeumaticoMutationOptions);
};
export const deletePresionNeumatico = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/PresionesNeumatico(${id})`, method: 'DELETE', signal }, options);
};

export const getDeletePresionNeumaticoMutationKey = () => ['deletePresionNeumatico'] as const;

export const getDeletePresionNeumaticoMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deletePresionNeumatico>>,
      TError,
      DeletePresionNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deletePresionNeumatico>>,
  TError,
  DeletePresionNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getDeletePresionNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deletePresionNeumatico>>,
    DeletePresionNeumaticoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deletePresionNeumatico(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeletePresionNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof deletePresionNeumatico>>>;

export type DeletePresionNeumaticoMutationError = void | ErroresValidacion | ErrorResponse;
export type DeletePresionNeumaticoMutationVariables = { id: number };

/** @summary Delete entity from PresionesNeumatico */
export const injectDeletePresionNeumatico = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deletePresionNeumatico>>,
    TError,
    DeletePresionNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deletePresionNeumatico>>,
  TError,
  DeletePresionNeumaticoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deletePresionNeumaticoMutationOptions = getDeletePresionNeumaticoMutationOptions(http, options);

  return injectMutation(() => deletePresionNeumaticoMutationOptions);
};
export const updatePresionNeumatico = (
  id: number,
  presionNeumaticoEscritura: PresionNeumaticoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PresionesNeumatico(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: presionNeumaticoEscritura,
      signal,
    },
    options,
  );
};

export const getUpdatePresionNeumaticoMutationKey = () => ['updatePresionNeumatico'] as const;

export const getUpdatePresionNeumaticoMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updatePresionNeumatico>>,
      TError,
      UpdatePresionNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updatePresionNeumatico>>,
  TError,
  UpdatePresionNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdatePresionNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updatePresionNeumatico>>,
    UpdatePresionNeumaticoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updatePresionNeumatico(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdatePresionNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof updatePresionNeumatico>>>;
export type UpdatePresionNeumaticoMutationBody = PresionNeumaticoEscritura;
export type UpdatePresionNeumaticoMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdatePresionNeumaticoMutationVariables = { id: number; data: PresionNeumaticoEscritura };

/** @summary Update entity in PresionesNeumatico */
export const injectUpdatePresionNeumatico = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updatePresionNeumatico>>,
    TError,
    UpdatePresionNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updatePresionNeumatico>>,
  TError,
  UpdatePresionNeumaticoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updatePresionNeumaticoMutationOptions = getUpdatePresionNeumaticoMutationOptions(http, options);

  return injectMutation(() => updatePresionNeumaticoMutationOptions);
};
export const presionesNeumaticoGetNeumatico = (
  id: number,
  params?: PresionesNeumaticoGetNeumaticoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Neumatico>(
    {
      url: `/simaveh/PresionesNeumatico(${id})/Neumatico`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getPresionesNeumaticoGetNeumaticoQueryKey = (
  id: number,
  params?: PresionesNeumaticoGetNeumaticoParams,
) => {
  return [`/simaveh/PresionesNeumatico(${id})/Neumatico`, ...(params ? [params] : [])] as const;
};

export const getPresionesNeumaticoGetNeumaticoQueryOptions = <
  TData = Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: PresionesNeumaticoGetNeumaticoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getPresionesNeumaticoGetNeumaticoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>> = ({ signal }) =>
    presionesNeumaticoGetNeumatico(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>,
    TError,
    TData
  >;
};

export type PresionesNeumaticoGetNeumaticoQueryResult = NonNullable<
  Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>
>;
export type PresionesNeumaticoGetNeumaticoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Neumatico from PresionesNeumatico */
export function injectPresionesNeumaticoGetNeumatico<
  TData = Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: PresionesNeumaticoGetNeumaticoParams | (() => PresionesNeumaticoGetNeumaticoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>, TError, TData>>;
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
    return getPresionesNeumaticoGetNeumaticoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const presionesNeumaticoListRecomendacionesModeloVehiculo = (
  id: number,
  params?: PresionesNeumaticoListRecomendacionesModeloVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculoCollectionResponseResponse>(
    {
      url: `/simaveh/PresionesNeumatico(${id})/RecomendacionesModeloVehiculo`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getPresionesNeumaticoListRecomendacionesModeloVehiculoQueryKey = (
  id: number,
  params?: PresionesNeumaticoListRecomendacionesModeloVehiculoParams,
) => {
  return [`/simaveh/PresionesNeumatico(${id})/RecomendacionesModeloVehiculo`, ...(params ? [params] : [])] as const;
};

export const getPresionesNeumaticoListRecomendacionesModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: PresionesNeumaticoListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getPresionesNeumaticoListRecomendacionesModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>> = ({
    signal,
  }) => presionesNeumaticoListRecomendacionesModeloVehiculo(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
    TError,
    TData
  >;
};

export type PresionesNeumaticoListRecomendacionesModeloVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>
>;
export type PresionesNeumaticoListRecomendacionesModeloVehiculoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get RecomendacionesModeloVehiculo from PresionesNeumatico */
export function injectPresionesNeumaticoListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?:
    | PresionesNeumaticoListRecomendacionesModeloVehiculoParams
    | (() => PresionesNeumaticoListRecomendacionesModeloVehiculoParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<
            Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
            TError,
            TData
          >
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<
            Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
            TError,
            TData
          >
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
    return getPresionesNeumaticoListRecomendacionesModeloVehiculoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const presionesNeumaticoDeleteRef = (
  id: number,
  navigationProperty: 'RecomendacionesModeloVehiculo',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PresionesNeumatico(${id})/${navigationProperty}(${idRelacionado})/$ref`,
      method: 'DELETE',
      signal,
    },
    options,
  );
};

export const getPresionesNeumaticoDeleteRefMutationKey = () => ['presionesNeumaticoDeleteRef'] as const;

export const getPresionesNeumaticoDeleteRefMutationOptions = <TError = void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>,
      TError,
      PresionesNeumaticoDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>,
  TError,
  PresionesNeumaticoDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getPresionesNeumaticoDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>,
    PresionesNeumaticoDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return presionesNeumaticoDeleteRef(id, navigationProperty, idRelacionado, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type PresionesNeumaticoDeleteRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>
>;

export type PresionesNeumaticoDeleteRefMutationError = void;
export type PresionesNeumaticoDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de PresionNeumatico. */
export const injectPresionesNeumaticoDeleteRef = <TError = void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>,
    TError,
    PresionesNeumaticoDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>,
  TError,
  PresionesNeumaticoDeleteRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const presionesNeumaticoDeleteRefMutationOptions = getPresionesNeumaticoDeleteRefMutationOptions(http, options);

  return injectMutation(() => presionesNeumaticoDeleteRefMutationOptions);
};
export const presionesNeumaticoUpdateRef = (
  id: number,
  navigationProperty: 'Neumatico',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PresionesNeumatico(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getPresionesNeumaticoUpdateRefMutationKey = () => ['presionesNeumaticoUpdateRef'] as const;

export const getPresionesNeumaticoUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>,
      TError,
      PresionesNeumaticoUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>,
  TError,
  PresionesNeumaticoUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPresionesNeumaticoUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>,
    PresionesNeumaticoUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return presionesNeumaticoUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type PresionesNeumaticoUpdateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>
>;
export type PresionesNeumaticoUpdateRefMutationBody = ReferenceUpdate;
export type PresionesNeumaticoUpdateRefMutationError = ErroresValidacion | void;
export type PresionesNeumaticoUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Neumatico';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de PresionNeumatico. */
export const injectPresionesNeumaticoUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>,
    TError,
    PresionesNeumaticoUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>,
  TError,
  PresionesNeumaticoUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const presionesNeumaticoUpdateRefMutationOptions = getPresionesNeumaticoUpdateRefMutationOptions(http, options);

  return injectMutation(() => presionesNeumaticoUpdateRefMutationOptions);
};
export const presionesNeumaticoCreateRef = (
  id: number,
  navigationProperty: 'RecomendacionesModeloVehiculo',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PresionesNeumatico(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getPresionesNeumaticoCreateRefMutationKey = () => ['presionesNeumaticoCreateRef'] as const;

export const getPresionesNeumaticoCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>,
      TError,
      PresionesNeumaticoCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>,
  TError,
  PresionesNeumaticoCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPresionesNeumaticoCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>,
    PresionesNeumaticoCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return presionesNeumaticoCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type PresionesNeumaticoCreateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>
>;
export type PresionesNeumaticoCreateRefMutationBody = ReferenceCreate;
export type PresionesNeumaticoCreateRefMutationError = ErroresValidacion | void;
export type PresionesNeumaticoCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  data: ReferenceCreate;
};

/** @summary Agrega una entidad existente a una coleccion de PresionNeumatico. */
export const injectPresionesNeumaticoCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>,
    TError,
    PresionesNeumaticoCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>,
  TError,
  PresionesNeumaticoCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const presionesNeumaticoCreateRefMutationOptions = getPresionesNeumaticoCreateRefMutationOptions(http, options);

  return injectMutation(() => presionesNeumaticoCreateRefMutationOptions);
};
