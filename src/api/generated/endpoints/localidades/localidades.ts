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
  GetLocalidadParams,
  ListLocalidadParams,
  Localidad,
  LocalidadCollectionResponseResponse,
  LocalidadEscritura,
  LocalidadesGetPartidoParams,
  Partido,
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
export const listLocalidad = (
  params?: ListLocalidadParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<LocalidadCollectionResponseResponse>(
    { url: `/simaveh/Localidades`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListLocalidadQueryKey = (params?: ListLocalidadParams) => {
  return [`/simaveh/Localidades`, ...(params ? [params] : [])] as const;
};

export const getListLocalidadQueryOptions = <
  TData = Awaited<ReturnType<typeof listLocalidad>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListLocalidadParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listLocalidad>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListLocalidadQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listLocalidad>>> = ({ signal }) =>
    listLocalidad(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listLocalidad>>,
    TError,
    TData
  >;
};

export type ListLocalidadQueryResult = NonNullable<Awaited<ReturnType<typeof listLocalidad>>>;
export type ListLocalidadQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Localidades */
export function injectListLocalidad<
  TData = Awaited<ReturnType<typeof listLocalidad>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListLocalidadParams | (() => ListLocalidadParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listLocalidad>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listLocalidad>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListLocalidadQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createLocalidad = (
  localidadEscritura: LocalidadEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Localidad>(
    {
      url: `/simaveh/Localidades`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: localidadEscritura,
      signal,
    },
    options,
  );
};

export const getCreateLocalidadMutationKey = () => ['createLocalidad'] as const;

export const getCreateLocalidadMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createLocalidad>>,
      TError,
      CreateLocalidadMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createLocalidad>>,
  TError,
  CreateLocalidadMutationVariables,
  TContext
> => {
  const mutationKey = getCreateLocalidadMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createLocalidad>>, CreateLocalidadMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createLocalidad(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateLocalidadMutationResult = NonNullable<Awaited<ReturnType<typeof createLocalidad>>>;
export type CreateLocalidadMutationBody = LocalidadEscritura;
export type CreateLocalidadMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateLocalidadMutationVariables = { data: LocalidadEscritura };

/** @summary Add new entity to Localidades */
export const injectCreateLocalidad = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createLocalidad>>,
    TError,
    CreateLocalidadMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createLocalidad>>,
  TError,
  CreateLocalidadMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createLocalidadMutationOptions = getCreateLocalidadMutationOptions(http, options);

  return injectMutation(() => createLocalidadMutationOptions);
};
export const getLocalidad = (
  id: number,
  params?: GetLocalidadParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Localidad>(
    {
      url: `/simaveh/Localidades(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetLocalidadQueryKey = (id: number, params?: GetLocalidadParams) => {
  return [`/simaveh/Localidades(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetLocalidadQueryOptions = <
  TData = Awaited<ReturnType<typeof getLocalidad>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetLocalidadParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getLocalidad>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetLocalidadQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getLocalidad>>> = ({ signal }) =>
    getLocalidad(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getLocalidad>>,
    TError,
    TData
  >;
};

export type GetLocalidadQueryResult = NonNullable<Awaited<ReturnType<typeof getLocalidad>>>;
export type GetLocalidadQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Localidades by key */
export function injectGetLocalidad<
  TData = Awaited<ReturnType<typeof getLocalidad>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetLocalidadParams | (() => GetLocalidadParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getLocalidad>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getLocalidad>>, TError, TData>>;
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
    return getGetLocalidadQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceLocalidad = (
  id: number,
  localidadEscritura: LocalidadEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Localidades(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: localidadEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceLocalidadMutationKey = () => ['replaceLocalidad'] as const;

export const getReplaceLocalidadMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceLocalidad>>,
      TError,
      ReplaceLocalidadMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceLocalidad>>,
  TError,
  ReplaceLocalidadMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceLocalidadMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceLocalidad>>,
    ReplaceLocalidadMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceLocalidad(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceLocalidadMutationResult = NonNullable<Awaited<ReturnType<typeof replaceLocalidad>>>;
export type ReplaceLocalidadMutationBody = LocalidadEscritura;
export type ReplaceLocalidadMutationError = ErroresValidacion | void;
export type ReplaceLocalidadMutationVariables = { id: number; data: LocalidadEscritura };

/** @summary Reemplaza un/a Localidad existente (todas sus propiedades). */
export const injectReplaceLocalidad = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceLocalidad>>,
    TError,
    ReplaceLocalidadMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceLocalidad>>,
  TError,
  ReplaceLocalidadMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceLocalidadMutationOptions = getReplaceLocalidadMutationOptions(http, options);

  return injectMutation(() => replaceLocalidadMutationOptions);
};
export const deleteLocalidad = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Localidades(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteLocalidadMutationKey = () => ['deleteLocalidad'] as const;

export const getDeleteLocalidadMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteLocalidad>>,
      TError,
      DeleteLocalidadMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteLocalidad>>,
  TError,
  DeleteLocalidadMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteLocalidadMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteLocalidad>>, DeleteLocalidadMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteLocalidad(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteLocalidadMutationResult = NonNullable<Awaited<ReturnType<typeof deleteLocalidad>>>;

export type DeleteLocalidadMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteLocalidadMutationVariables = { id: number };

/** @summary Delete entity from Localidades */
export const injectDeleteLocalidad = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteLocalidad>>,
    TError,
    DeleteLocalidadMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteLocalidad>>,
  TError,
  DeleteLocalidadMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteLocalidadMutationOptions = getDeleteLocalidadMutationOptions(http, options);

  return injectMutation(() => deleteLocalidadMutationOptions);
};
export const updateLocalidad = (
  id: number,
  localidadEscritura: LocalidadEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Localidades(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: localidadEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateLocalidadMutationKey = () => ['updateLocalidad'] as const;

export const getUpdateLocalidadMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateLocalidad>>,
      TError,
      UpdateLocalidadMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateLocalidad>>,
  TError,
  UpdateLocalidadMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateLocalidadMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateLocalidad>>, UpdateLocalidadMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateLocalidad(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateLocalidadMutationResult = NonNullable<Awaited<ReturnType<typeof updateLocalidad>>>;
export type UpdateLocalidadMutationBody = LocalidadEscritura;
export type UpdateLocalidadMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateLocalidadMutationVariables = { id: number; data: LocalidadEscritura };

/** @summary Update entity in Localidades */
export const injectUpdateLocalidad = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateLocalidad>>,
    TError,
    UpdateLocalidadMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateLocalidad>>,
  TError,
  UpdateLocalidadMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateLocalidadMutationOptions = getUpdateLocalidadMutationOptions(http, options);

  return injectMutation(() => updateLocalidadMutationOptions);
};
export const localidadesGetPartido = (
  id: number,
  params?: LocalidadesGetPartidoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Partido>(
    {
      url: `/simaveh/Localidades(${id})/Partido`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getLocalidadesGetPartidoQueryKey = (id: number, params?: LocalidadesGetPartidoParams) => {
  return [`/simaveh/Localidades(${id})/Partido`, ...(params ? [params] : [])] as const;
};

export const getLocalidadesGetPartidoQueryOptions = <
  TData = Awaited<ReturnType<typeof localidadesGetPartido>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: LocalidadesGetPartidoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof localidadesGetPartido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getLocalidadesGetPartidoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof localidadesGetPartido>>> = ({ signal }) =>
    localidadesGetPartido(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof localidadesGetPartido>>,
    TError,
    TData
  >;
};

export type LocalidadesGetPartidoQueryResult = NonNullable<Awaited<ReturnType<typeof localidadesGetPartido>>>;
export type LocalidadesGetPartidoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Partido from Localidades */
export function injectLocalidadesGetPartido<
  TData = Awaited<ReturnType<typeof localidadesGetPartido>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: LocalidadesGetPartidoParams | (() => LocalidadesGetPartidoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof localidadesGetPartido>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof localidadesGetPartido>>, TError, TData>>;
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
    return getLocalidadesGetPartidoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const localidadesUpdateRef = (
  id: number,
  navigationProperty: 'Partido',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Localidades(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getLocalidadesUpdateRefMutationKey = () => ['localidadesUpdateRef'] as const;

export const getLocalidadesUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof localidadesUpdateRef>>,
      TError,
      LocalidadesUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof localidadesUpdateRef>>,
  TError,
  LocalidadesUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getLocalidadesUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof localidadesUpdateRef>>,
    LocalidadesUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return localidadesUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type LocalidadesUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof localidadesUpdateRef>>>;
export type LocalidadesUpdateRefMutationBody = ReferenceUpdate;
export type LocalidadesUpdateRefMutationError = ErroresValidacion | void;
export type LocalidadesUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Partido';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Localidad. */
export const injectLocalidadesUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof localidadesUpdateRef>>,
    TError,
    LocalidadesUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof localidadesUpdateRef>>,
  TError,
  LocalidadesUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const localidadesUpdateRefMutationOptions = getLocalidadesUpdateRefMutationOptions(http, options);

  return injectMutation(() => localidadesUpdateRefMutationOptions);
};
