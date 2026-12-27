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
  Automovil,
  AutomovilCollectionResponseResponse,
  AutomovilEscritura,
  AutomovilesGetUsuarioParams,
  AutomovilesListServiciosReparadoresParams,
  ErrorResponse,
  ErroresValidacion,
  GetAutomovilParams,
  ListAutomovilParams,
  ReferenceCreate,
  ReferenceUpdate,
  ServicioReparador,
  ServicioReparadorCollectionResponseResponse,
  ServicioReparadorEscritura,
  Usuario,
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
export const listAutomovil = (
  params?: ListAutomovilParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<AutomovilCollectionResponseResponse>(
    { url: `/simaveh/Automoviles`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListAutomovilQueryKey = (params?: ListAutomovilParams) => {
  return [`/simaveh/Automoviles`, ...(params ? [params] : [])] as const;
};

export const getListAutomovilQueryOptions = <
  TData = Awaited<ReturnType<typeof listAutomovil>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListAutomovilParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listAutomovil>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListAutomovilQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listAutomovil>>> = ({ signal }) =>
    listAutomovil(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listAutomovil>>,
    TError,
    TData
  >;
};

export type ListAutomovilQueryResult = NonNullable<Awaited<ReturnType<typeof listAutomovil>>>;
export type ListAutomovilQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Automoviles */
export function injectListAutomovil<
  TData = Awaited<ReturnType<typeof listAutomovil>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListAutomovilParams | (() => ListAutomovilParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listAutomovil>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listAutomovil>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListAutomovilQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createAutomovil = (
  automovilEscritura: AutomovilEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Automovil>(
    {
      url: `/simaveh/Automoviles`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: automovilEscritura,
      signal,
    },
    options,
  );
};

export const getCreateAutomovilMutationKey = () => ['createAutomovil'] as const;

export const getCreateAutomovilMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createAutomovil>>,
      TError,
      CreateAutomovilMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createAutomovil>>,
  TError,
  CreateAutomovilMutationVariables,
  TContext
> => {
  const mutationKey = getCreateAutomovilMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createAutomovil>>, CreateAutomovilMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createAutomovil(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateAutomovilMutationResult = NonNullable<Awaited<ReturnType<typeof createAutomovil>>>;
export type CreateAutomovilMutationBody = AutomovilEscritura;
export type CreateAutomovilMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateAutomovilMutationVariables = { data: AutomovilEscritura };

/** @summary Add new entity to Automoviles */
export const injectCreateAutomovil = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createAutomovil>>,
    TError,
    CreateAutomovilMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createAutomovil>>,
  TError,
  CreateAutomovilMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createAutomovilMutationOptions = getCreateAutomovilMutationOptions(http, options);

  return injectMutation(() => createAutomovilMutationOptions);
};
export const getAutomovil = (
  id: number,
  params?: GetAutomovilParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Automovil>(
    {
      url: `/simaveh/Automoviles(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetAutomovilQueryKey = (id: number, params?: GetAutomovilParams) => {
  return [`/simaveh/Automoviles(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetAutomovilQueryOptions = <
  TData = Awaited<ReturnType<typeof getAutomovil>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetAutomovilParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getAutomovil>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetAutomovilQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getAutomovil>>> = ({ signal }) =>
    getAutomovil(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getAutomovil>>,
    TError,
    TData
  >;
};

export type GetAutomovilQueryResult = NonNullable<Awaited<ReturnType<typeof getAutomovil>>>;
export type GetAutomovilQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Automoviles by key */
export function injectGetAutomovil<
  TData = Awaited<ReturnType<typeof getAutomovil>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetAutomovilParams | (() => GetAutomovilParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getAutomovil>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getAutomovil>>, TError, TData>>;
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
    return getGetAutomovilQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceAutomovil = (
  id: number,
  automovilEscritura: AutomovilEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Automoviles(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: automovilEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceAutomovilMutationKey = () => ['replaceAutomovil'] as const;

export const getReplaceAutomovilMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceAutomovil>>,
      TError,
      ReplaceAutomovilMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceAutomovil>>,
  TError,
  ReplaceAutomovilMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceAutomovilMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceAutomovil>>,
    ReplaceAutomovilMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceAutomovil(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceAutomovilMutationResult = NonNullable<Awaited<ReturnType<typeof replaceAutomovil>>>;
export type ReplaceAutomovilMutationBody = AutomovilEscritura;
export type ReplaceAutomovilMutationError = ErroresValidacion | void;
export type ReplaceAutomovilMutationVariables = { id: number; data: AutomovilEscritura };

/** @summary Reemplaza un/a Automovil existente (todas sus propiedades). */
export const injectReplaceAutomovil = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceAutomovil>>,
    TError,
    ReplaceAutomovilMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceAutomovil>>,
  TError,
  ReplaceAutomovilMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceAutomovilMutationOptions = getReplaceAutomovilMutationOptions(http, options);

  return injectMutation(() => replaceAutomovilMutationOptions);
};
export const deleteAutomovil = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Automoviles(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteAutomovilMutationKey = () => ['deleteAutomovil'] as const;

export const getDeleteAutomovilMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteAutomovil>>,
      TError,
      DeleteAutomovilMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteAutomovil>>,
  TError,
  DeleteAutomovilMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteAutomovilMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteAutomovil>>, DeleteAutomovilMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteAutomovil(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteAutomovilMutationResult = NonNullable<Awaited<ReturnType<typeof deleteAutomovil>>>;

export type DeleteAutomovilMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteAutomovilMutationVariables = { id: number };

/** @summary Delete entity from Automoviles */
export const injectDeleteAutomovil = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteAutomovil>>,
    TError,
    DeleteAutomovilMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteAutomovil>>,
  TError,
  DeleteAutomovilMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteAutomovilMutationOptions = getDeleteAutomovilMutationOptions(http, options);

  return injectMutation(() => deleteAutomovilMutationOptions);
};
export const updateAutomovil = (
  id: number,
  automovilEscritura: AutomovilEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Automoviles(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: automovilEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateAutomovilMutationKey = () => ['updateAutomovil'] as const;

export const getUpdateAutomovilMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateAutomovil>>,
      TError,
      UpdateAutomovilMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateAutomovil>>,
  TError,
  UpdateAutomovilMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateAutomovilMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateAutomovil>>, UpdateAutomovilMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateAutomovil(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateAutomovilMutationResult = NonNullable<Awaited<ReturnType<typeof updateAutomovil>>>;
export type UpdateAutomovilMutationBody = AutomovilEscritura;
export type UpdateAutomovilMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateAutomovilMutationVariables = { id: number; data: AutomovilEscritura };

/** @summary Update entity in Automoviles */
export const injectUpdateAutomovil = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateAutomovil>>,
    TError,
    UpdateAutomovilMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateAutomovil>>,
  TError,
  UpdateAutomovilMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateAutomovilMutationOptions = getUpdateAutomovilMutationOptions(http, options);

  return injectMutation(() => updateAutomovilMutationOptions);
};
export const automovilesListServiciosReparadores = (
  id: number,
  params?: AutomovilesListServiciosReparadoresParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ServicioReparadorCollectionResponseResponse>(
    {
      url: `/simaveh/Automoviles(${id})/ServiciosReparadores`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getAutomovilesListServiciosReparadoresQueryKey = (
  id: number,
  params?: AutomovilesListServiciosReparadoresParams,
) => {
  return [`/simaveh/Automoviles(${id})/ServiciosReparadores`, ...(params ? [params] : [])] as const;
};

export const getAutomovilesListServiciosReparadoresQueryOptions = <
  TData = Awaited<ReturnType<typeof automovilesListServiciosReparadores>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: AutomovilesListServiciosReparadoresParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof automovilesListServiciosReparadores>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getAutomovilesListServiciosReparadoresQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof automovilesListServiciosReparadores>>> = ({ signal }) =>
    automovilesListServiciosReparadores(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof automovilesListServiciosReparadores>>,
    TError,
    TData
  >;
};

export type AutomovilesListServiciosReparadoresQueryResult = NonNullable<
  Awaited<ReturnType<typeof automovilesListServiciosReparadores>>
>;
export type AutomovilesListServiciosReparadoresQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get ServiciosReparadores from Automoviles */
export function injectAutomovilesListServiciosReparadores<
  TData = Awaited<ReturnType<typeof automovilesListServiciosReparadores>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: AutomovilesListServiciosReparadoresParams | (() => AutomovilesListServiciosReparadoresParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof automovilesListServiciosReparadores>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof automovilesListServiciosReparadores>>, TError, TData>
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
    return getAutomovilesListServiciosReparadoresQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const automovilesCreateServiciosReparadores = (
  id: number,
  servicioReparadorEscritura: ServicioReparadorEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ServicioReparador>(
    {
      url: `/simaveh/Automoviles(${id})/ServiciosReparadores`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: servicioReparadorEscritura,
      signal,
    },
    options,
  );
};

export const getAutomovilesCreateServiciosReparadoresMutationKey = () =>
  ['automovilesCreateServiciosReparadores'] as const;

export const getAutomovilesCreateServiciosReparadoresMutationOptions = <
  TError = ErroresValidacion | void,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>,
      TError,
      AutomovilesCreateServiciosReparadoresMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>,
  TError,
  AutomovilesCreateServiciosReparadoresMutationVariables,
  TContext
> => {
  const mutationKey = getAutomovilesCreateServiciosReparadoresMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>,
    AutomovilesCreateServiciosReparadoresMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return automovilesCreateServiciosReparadores(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type AutomovilesCreateServiciosReparadoresMutationResult = NonNullable<
  Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>
>;
export type AutomovilesCreateServiciosReparadoresMutationBody = ServicioReparadorEscritura;
export type AutomovilesCreateServiciosReparadoresMutationError = ErroresValidacion | void;
export type AutomovilesCreateServiciosReparadoresMutationVariables = { id: number; data: ServicioReparadorEscritura };

/** @summary Crea un elemento de ServiciosReparadores ya vinculado a este/a Automovil. */
export const injectAutomovilesCreateServiciosReparadores = <
  TError = ErroresValidacion | void,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>,
    TError,
    AutomovilesCreateServiciosReparadoresMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>,
  TError,
  AutomovilesCreateServiciosReparadoresMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const automovilesCreateServiciosReparadoresMutationOptions = getAutomovilesCreateServiciosReparadoresMutationOptions(
    http,
    options,
  );

  return injectMutation(() => automovilesCreateServiciosReparadoresMutationOptions);
};
export const automovilesGetUsuario = (
  id: number,
  params?: AutomovilesGetUsuarioParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Usuario>(
    {
      url: `/simaveh/Automoviles(${id})/Usuario`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getAutomovilesGetUsuarioQueryKey = (id: number, params?: AutomovilesGetUsuarioParams) => {
  return [`/simaveh/Automoviles(${id})/Usuario`, ...(params ? [params] : [])] as const;
};

export const getAutomovilesGetUsuarioQueryOptions = <
  TData = Awaited<ReturnType<typeof automovilesGetUsuario>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: AutomovilesGetUsuarioParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof automovilesGetUsuario>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getAutomovilesGetUsuarioQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof automovilesGetUsuario>>> = ({ signal }) =>
    automovilesGetUsuario(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof automovilesGetUsuario>>,
    TError,
    TData
  >;
};

export type AutomovilesGetUsuarioQueryResult = NonNullable<Awaited<ReturnType<typeof automovilesGetUsuario>>>;
export type AutomovilesGetUsuarioQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Usuario from Automoviles */
export function injectAutomovilesGetUsuario<
  TData = Awaited<ReturnType<typeof automovilesGetUsuario>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: AutomovilesGetUsuarioParams | (() => AutomovilesGetUsuarioParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof automovilesGetUsuario>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof automovilesGetUsuario>>, TError, TData>>;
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
    return getAutomovilesGetUsuarioQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const automovilesUpdateRef = (
  id: number,
  navigationProperty: 'ModeloVehiculo' | 'Usuario',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Automoviles(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getAutomovilesUpdateRefMutationKey = () => ['automovilesUpdateRef'] as const;

export const getAutomovilesUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof automovilesUpdateRef>>,
      TError,
      AutomovilesUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof automovilesUpdateRef>>,
  TError,
  AutomovilesUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getAutomovilesUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof automovilesUpdateRef>>,
    AutomovilesUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return automovilesUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type AutomovilesUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof automovilesUpdateRef>>>;
export type AutomovilesUpdateRefMutationBody = ReferenceUpdate;
export type AutomovilesUpdateRefMutationError = ErroresValidacion | void;
export type AutomovilesUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'ModeloVehiculo' | 'Usuario';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Automovil. */
export const injectAutomovilesUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof automovilesUpdateRef>>,
    TError,
    AutomovilesUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof automovilesUpdateRef>>,
  TError,
  AutomovilesUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const automovilesUpdateRefMutationOptions = getAutomovilesUpdateRefMutationOptions(http, options);

  return injectMutation(() => automovilesUpdateRefMutationOptions);
};
export const automovilesCreateRef = (
  id: number,
  navigationProperty: 'ServiciosReparadores',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Automoviles(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getAutomovilesCreateRefMutationKey = () => ['automovilesCreateRef'] as const;

export const getAutomovilesCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof automovilesCreateRef>>,
      TError,
      AutomovilesCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof automovilesCreateRef>>,
  TError,
  AutomovilesCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getAutomovilesCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof automovilesCreateRef>>,
    AutomovilesCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return automovilesCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type AutomovilesCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof automovilesCreateRef>>>;
export type AutomovilesCreateRefMutationBody = ReferenceCreate;
export type AutomovilesCreateRefMutationError = ErroresValidacion | void;
export type AutomovilesCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'ServiciosReparadores';
  data: ReferenceCreate;
};

/** @summary Agrega una entidad existente a una coleccion de Automovil. */
export const injectAutomovilesCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof automovilesCreateRef>>,
    TError,
    AutomovilesCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof automovilesCreateRef>>,
  TError,
  AutomovilesCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const automovilesCreateRefMutationOptions = getAutomovilesCreateRefMutationOptions(http, options);

  return injectMutation(() => automovilesCreateRefMutationOptions);
};
