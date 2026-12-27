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
  Direccion,
  EntidadReparadora,
  EntidadReparadoraCollectionResponseResponse,
  EntidadReparadoraEscritura,
  EntidadesReparadorasGetDireccionParams,
  EntidadesReparadorasListReparadoresParams,
  EntidadesReparadorasListServiciosReparadoresParams,
  ErrorResponse,
  ErroresValidacion,
  GetEntidadReparadoraParams,
  ListEntidadReparadoraParams,
  ReferenceCreate,
  ReferenceUpdate,
  ReparadorCollectionResponseResponse,
  ServicioReparadorCollectionResponseResponse,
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
export const listEntidadReparadora = (
  params?: ListEntidadReparadoraParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EntidadReparadoraCollectionResponseResponse>(
    {
      url: `/simaveh/EntidadesReparadoras`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getListEntidadReparadoraQueryKey = (params?: ListEntidadReparadoraParams) => {
  return [`/simaveh/EntidadesReparadoras`, ...(params ? [params] : [])] as const;
};

export const getListEntidadReparadoraQueryOptions = <
  TData = Awaited<ReturnType<typeof listEntidadReparadora>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListEntidadReparadoraParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListEntidadReparadoraQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listEntidadReparadora>>> = ({ signal }) =>
    listEntidadReparadora(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listEntidadReparadora>>,
    TError,
    TData
  >;
};

export type ListEntidadReparadoraQueryResult = NonNullable<Awaited<ReturnType<typeof listEntidadReparadora>>>;
export type ListEntidadReparadoraQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from EntidadesReparadoras */
export function injectListEntidadReparadora<
  TData = Awaited<ReturnType<typeof listEntidadReparadora>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListEntidadReparadoraParams | (() => ListEntidadReparadoraParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listEntidadReparadora>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listEntidadReparadora>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListEntidadReparadoraQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createEntidadReparadora = (
  entidadReparadoraEscritura: EntidadReparadoraEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EntidadReparadora>(
    {
      url: `/simaveh/EntidadesReparadoras`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: entidadReparadoraEscritura,
      signal,
    },
    options,
  );
};

export const getCreateEntidadReparadoraMutationKey = () => ['createEntidadReparadora'] as const;

export const getCreateEntidadReparadoraMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createEntidadReparadora>>,
      TError,
      CreateEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createEntidadReparadora>>,
  TError,
  CreateEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getCreateEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createEntidadReparadora>>,
    CreateEntidadReparadoraMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createEntidadReparadora(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateEntidadReparadoraMutationResult = NonNullable<Awaited<ReturnType<typeof createEntidadReparadora>>>;
export type CreateEntidadReparadoraMutationBody = EntidadReparadoraEscritura;
export type CreateEntidadReparadoraMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateEntidadReparadoraMutationVariables = { data: EntidadReparadoraEscritura };

/** @summary Add new entity to EntidadesReparadoras */
export const injectCreateEntidadReparadora = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createEntidadReparadora>>,
    TError,
    CreateEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createEntidadReparadora>>,
  TError,
  CreateEntidadReparadoraMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createEntidadReparadoraMutationOptions = getCreateEntidadReparadoraMutationOptions(http, options);

  return injectMutation(() => createEntidadReparadoraMutationOptions);
};
export const getEntidadReparadora = (
  id: number,
  params?: GetEntidadReparadoraParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EntidadReparadora>(
    {
      url: `/simaveh/EntidadesReparadoras(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetEntidadReparadoraQueryKey = (id: number, params?: GetEntidadReparadoraParams) => {
  return [`/simaveh/EntidadesReparadoras(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetEntidadReparadoraQueryOptions = <
  TData = Awaited<ReturnType<typeof getEntidadReparadora>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetEntidadReparadoraParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetEntidadReparadoraQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getEntidadReparadora>>> = ({ signal }) =>
    getEntidadReparadora(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getEntidadReparadora>>,
    TError,
    TData
  >;
};

export type GetEntidadReparadoraQueryResult = NonNullable<Awaited<ReturnType<typeof getEntidadReparadora>>>;
export type GetEntidadReparadoraQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from EntidadesReparadoras by key */
export function injectGetEntidadReparadora<
  TData = Awaited<ReturnType<typeof getEntidadReparadora>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetEntidadReparadoraParams | (() => GetEntidadReparadoraParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getEntidadReparadora>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getEntidadReparadora>>, TError, TData>>;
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
    return getGetEntidadReparadoraQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceEntidadReparadora = (
  id: number,
  entidadReparadoraEscritura: EntidadReparadoraEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/EntidadesReparadoras(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: entidadReparadoraEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceEntidadReparadoraMutationKey = () => ['replaceEntidadReparadora'] as const;

export const getReplaceEntidadReparadoraMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceEntidadReparadora>>,
      TError,
      ReplaceEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceEntidadReparadora>>,
  TError,
  ReplaceEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceEntidadReparadora>>,
    ReplaceEntidadReparadoraMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceEntidadReparadora(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceEntidadReparadoraMutationResult = NonNullable<Awaited<ReturnType<typeof replaceEntidadReparadora>>>;
export type ReplaceEntidadReparadoraMutationBody = EntidadReparadoraEscritura;
export type ReplaceEntidadReparadoraMutationError = ErroresValidacion | void;
export type ReplaceEntidadReparadoraMutationVariables = { id: number; data: EntidadReparadoraEscritura };

/** @summary Reemplaza un/a EntidadReparadora existente (todas sus propiedades). */
export const injectReplaceEntidadReparadora = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceEntidadReparadora>>,
    TError,
    ReplaceEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceEntidadReparadora>>,
  TError,
  ReplaceEntidadReparadoraMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceEntidadReparadoraMutationOptions = getReplaceEntidadReparadoraMutationOptions(http, options);

  return injectMutation(() => replaceEntidadReparadoraMutationOptions);
};
export const deleteEntidadReparadora = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/EntidadesReparadoras(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteEntidadReparadoraMutationKey = () => ['deleteEntidadReparadora'] as const;

export const getDeleteEntidadReparadoraMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteEntidadReparadora>>,
      TError,
      DeleteEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteEntidadReparadora>>,
  TError,
  DeleteEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteEntidadReparadora>>,
    DeleteEntidadReparadoraMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteEntidadReparadora(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteEntidadReparadoraMutationResult = NonNullable<Awaited<ReturnType<typeof deleteEntidadReparadora>>>;

export type DeleteEntidadReparadoraMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteEntidadReparadoraMutationVariables = { id: number };

/** @summary Delete entity from EntidadesReparadoras */
export const injectDeleteEntidadReparadora = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteEntidadReparadora>>,
    TError,
    DeleteEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteEntidadReparadora>>,
  TError,
  DeleteEntidadReparadoraMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteEntidadReparadoraMutationOptions = getDeleteEntidadReparadoraMutationOptions(http, options);

  return injectMutation(() => deleteEntidadReparadoraMutationOptions);
};
export const updateEntidadReparadora = (
  id: number,
  entidadReparadoraEscritura: EntidadReparadoraEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/EntidadesReparadoras(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: entidadReparadoraEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateEntidadReparadoraMutationKey = () => ['updateEntidadReparadora'] as const;

export const getUpdateEntidadReparadoraMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateEntidadReparadora>>,
      TError,
      UpdateEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateEntidadReparadora>>,
  TError,
  UpdateEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateEntidadReparadora>>,
    UpdateEntidadReparadoraMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateEntidadReparadora(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateEntidadReparadoraMutationResult = NonNullable<Awaited<ReturnType<typeof updateEntidadReparadora>>>;
export type UpdateEntidadReparadoraMutationBody = EntidadReparadoraEscritura;
export type UpdateEntidadReparadoraMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateEntidadReparadoraMutationVariables = { id: number; data: EntidadReparadoraEscritura };

/** @summary Update entity in EntidadesReparadoras */
export const injectUpdateEntidadReparadora = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateEntidadReparadora>>,
    TError,
    UpdateEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateEntidadReparadora>>,
  TError,
  UpdateEntidadReparadoraMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateEntidadReparadoraMutationOptions = getUpdateEntidadReparadoraMutationOptions(http, options);

  return injectMutation(() => updateEntidadReparadoraMutationOptions);
};
export const entidadesReparadorasGetDireccion = (
  id: number,
  params?: EntidadesReparadorasGetDireccionParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Direccion>(
    {
      url: `/simaveh/EntidadesReparadoras(${id})/Direccion`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getEntidadesReparadorasGetDireccionQueryKey = (
  id: number,
  params?: EntidadesReparadorasGetDireccionParams,
) => {
  return [`/simaveh/EntidadesReparadoras(${id})/Direccion`, ...(params ? [params] : [])] as const;
};

export const getEntidadesReparadorasGetDireccionQueryOptions = <
  TData = Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: EntidadesReparadorasGetDireccionParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getEntidadesReparadorasGetDireccionQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>> = ({ signal }) =>
    entidadesReparadorasGetDireccion(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>,
    TError,
    TData
  >;
};

export type EntidadesReparadorasGetDireccionQueryResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>
>;
export type EntidadesReparadorasGetDireccionQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Direccion from EntidadesReparadoras */
export function injectEntidadesReparadorasGetDireccion<
  TData = Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: EntidadesReparadorasGetDireccionParams | (() => EntidadesReparadorasGetDireccionParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>, TError, TData>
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
    return getEntidadesReparadorasGetDireccionQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const entidadesReparadorasListReparadores = (
  id: number,
  params?: EntidadesReparadorasListReparadoresParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ReparadorCollectionResponseResponse>(
    {
      url: `/simaveh/EntidadesReparadoras(${id})/Reparadores`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getEntidadesReparadorasListReparadoresQueryKey = (
  id: number,
  params?: EntidadesReparadorasListReparadoresParams,
) => {
  return [`/simaveh/EntidadesReparadoras(${id})/Reparadores`, ...(params ? [params] : [])] as const;
};

export const getEntidadesReparadorasListReparadoresQueryOptions = <
  TData = Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: EntidadesReparadorasListReparadoresParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getEntidadesReparadorasListReparadoresQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>> = ({ signal }) =>
    entidadesReparadorasListReparadores(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>,
    TError,
    TData
  >;
};

export type EntidadesReparadorasListReparadoresQueryResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>
>;
export type EntidadesReparadorasListReparadoresQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Reparadores from EntidadesReparadoras */
export function injectEntidadesReparadorasListReparadores<
  TData = Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: EntidadesReparadorasListReparadoresParams | (() => EntidadesReparadorasListReparadoresParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>, TError, TData>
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
    return getEntidadesReparadorasListReparadoresQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const entidadesReparadorasListServiciosReparadores = (
  id: number,
  params?: EntidadesReparadorasListServiciosReparadoresParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ServicioReparadorCollectionResponseResponse>(
    {
      url: `/simaveh/EntidadesReparadoras(${id})/ServiciosReparadores`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getEntidadesReparadorasListServiciosReparadoresQueryKey = (
  id: number,
  params?: EntidadesReparadorasListServiciosReparadoresParams,
) => {
  return [`/simaveh/EntidadesReparadoras(${id})/ServiciosReparadores`, ...(params ? [params] : [])] as const;
};

export const getEntidadesReparadorasListServiciosReparadoresQueryOptions = <
  TData = Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: EntidadesReparadorasListServiciosReparadoresParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getEntidadesReparadorasListServiciosReparadoresQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>> = ({
    signal,
  }) => entidadesReparadorasListServiciosReparadores(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
    TError,
    TData
  >;
};

export type EntidadesReparadorasListServiciosReparadoresQueryResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>
>;
export type EntidadesReparadorasListServiciosReparadoresQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get ServiciosReparadores from EntidadesReparadoras */
export function injectEntidadesReparadorasListServiciosReparadores<
  TData = Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?:
    | EntidadesReparadorasListServiciosReparadoresParams
    | (() => EntidadesReparadorasListServiciosReparadoresParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>, TError, TData>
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
    return getEntidadesReparadorasListServiciosReparadoresQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const entidadesReparadorasDeleteRef = (
  id: number,
  navigationProperty: 'Reparadores' | 'ServiciosReparadores',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/EntidadesReparadoras(${id})/${navigationProperty}(${idRelacionado})/$ref`,
      method: 'DELETE',
      signal,
    },
    options,
  );
};

export const getEntidadesReparadorasDeleteRefMutationKey = () => ['entidadesReparadorasDeleteRef'] as const;

export const getEntidadesReparadorasDeleteRefMutationOptions = <TError = void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>,
      TError,
      EntidadesReparadorasDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>,
  TError,
  EntidadesReparadorasDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getEntidadesReparadorasDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>,
    EntidadesReparadorasDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return entidadesReparadorasDeleteRef(id, navigationProperty, idRelacionado, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type EntidadesReparadorasDeleteRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>
>;

export type EntidadesReparadorasDeleteRefMutationError = void;
export type EntidadesReparadorasDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'Reparadores' | 'ServiciosReparadores';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de EntidadReparadora. */
export const injectEntidadesReparadorasDeleteRef = <TError = void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>,
    TError,
    EntidadesReparadorasDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>,
  TError,
  EntidadesReparadorasDeleteRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const entidadesReparadorasDeleteRefMutationOptions = getEntidadesReparadorasDeleteRefMutationOptions(http, options);

  return injectMutation(() => entidadesReparadorasDeleteRefMutationOptions);
};
export const entidadesReparadorasUpdateRef = (
  id: number,
  navigationProperty: 'Direccion' | 'TipoEntidadReparadora',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/EntidadesReparadoras(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getEntidadesReparadorasUpdateRefMutationKey = () => ['entidadesReparadorasUpdateRef'] as const;

export const getEntidadesReparadorasUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>,
      TError,
      EntidadesReparadorasUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>,
  TError,
  EntidadesReparadorasUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getEntidadesReparadorasUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>,
    EntidadesReparadorasUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return entidadesReparadorasUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type EntidadesReparadorasUpdateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>
>;
export type EntidadesReparadorasUpdateRefMutationBody = ReferenceUpdate;
export type EntidadesReparadorasUpdateRefMutationError = ErroresValidacion | void;
export type EntidadesReparadorasUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Direccion' | 'TipoEntidadReparadora';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de EntidadReparadora. */
export const injectEntidadesReparadorasUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>,
    TError,
    EntidadesReparadorasUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>,
  TError,
  EntidadesReparadorasUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const entidadesReparadorasUpdateRefMutationOptions = getEntidadesReparadorasUpdateRefMutationOptions(http, options);

  return injectMutation(() => entidadesReparadorasUpdateRefMutationOptions);
};
export const entidadesReparadorasCreateRef = (
  id: number,
  navigationProperty: 'Reparadores' | 'ServiciosReparadores',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/EntidadesReparadoras(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getEntidadesReparadorasCreateRefMutationKey = () => ['entidadesReparadorasCreateRef'] as const;

export const getEntidadesReparadorasCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>,
      TError,
      EntidadesReparadorasCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>,
  TError,
  EntidadesReparadorasCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getEntidadesReparadorasCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>,
    EntidadesReparadorasCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return entidadesReparadorasCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type EntidadesReparadorasCreateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>
>;
export type EntidadesReparadorasCreateRefMutationBody = ReferenceCreate;
export type EntidadesReparadorasCreateRefMutationError = ErroresValidacion | void;
export type EntidadesReparadorasCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Reparadores' | 'ServiciosReparadores';
  data: ReferenceCreate;
};

/** @summary Agrega una entidad existente a una coleccion de EntidadReparadora. */
export const injectEntidadesReparadorasCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>,
    TError,
    EntidadesReparadorasCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>,
  TError,
  EntidadesReparadorasCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const entidadesReparadorasCreateRefMutationOptions = getEntidadesReparadorasCreateRefMutationOptions(http, options);

  return injectMutation(() => entidadesReparadorasCreateRefMutationOptions);
};
