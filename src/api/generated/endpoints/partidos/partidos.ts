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
  GetPartidoParams,
  ListPartidoParams,
  LocalidadCollectionResponseResponse,
  Partido,
  PartidoCollectionResponseResponse,
  PartidoEscritura,
  PartidosGetProvinciaParams,
  PartidosListLocalidadesParams,
  Provincia,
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
export const listPartido = (
  params?: ListPartidoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PartidoCollectionResponseResponse>(
    { url: `/simaveh/Partidos`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListPartidoQueryKey = (params?: ListPartidoParams) => {
  return [`/simaveh/Partidos`, ...(params ? [params] : [])] as const;
};

export const getListPartidoQueryOptions = <
  TData = Awaited<ReturnType<typeof listPartido>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListPartidoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listPartido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListPartidoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listPartido>>> = ({ signal }) =>
    listPartido(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listPartido>>,
    TError,
    TData
  >;
};

export type ListPartidoQueryResult = NonNullable<Awaited<ReturnType<typeof listPartido>>>;
export type ListPartidoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Partidos */
export function injectListPartido<
  TData = Awaited<ReturnType<typeof listPartido>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListPartidoParams | (() => ListPartidoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listPartido>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listPartido>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListPartidoQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createPartido = (
  partidoEscritura: PartidoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Partido>(
    {
      url: `/simaveh/Partidos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: partidoEscritura,
      signal,
    },
    options,
  );
};

export const getCreatePartidoMutationKey = () => ['createPartido'] as const;

export const getCreatePartidoMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createPartido>>,
      TError,
      CreatePartidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createPartido>>,
  TError,
  CreatePartidoMutationVariables,
  TContext
> => {
  const mutationKey = getCreatePartidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createPartido>>, CreatePartidoMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createPartido(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreatePartidoMutationResult = NonNullable<Awaited<ReturnType<typeof createPartido>>>;
export type CreatePartidoMutationBody = PartidoEscritura;
export type CreatePartidoMutationError = ErroresValidacion | void | ErrorResponse;
export type CreatePartidoMutationVariables = { data: PartidoEscritura };

/** @summary Add new entity to Partidos */
export const injectCreatePartido = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createPartido>>,
    TError,
    CreatePartidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createPartido>>,
  TError,
  CreatePartidoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createPartidoMutationOptions = getCreatePartidoMutationOptions(http, options);

  return injectMutation(() => createPartidoMutationOptions);
};
export const getPartido = (
  id: number,
  params?: GetPartidoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Partido>(
    { url: `/simaveh/Partidos(${id})`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getGetPartidoQueryKey = (id: number, params?: GetPartidoParams) => {
  return [`/simaveh/Partidos(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetPartidoQueryOptions = <
  TData = Awaited<ReturnType<typeof getPartido>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetPartidoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getPartido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetPartidoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPartido>>> = ({ signal }) =>
    getPartido(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getPartido>>,
    TError,
    TData
  >;
};

export type GetPartidoQueryResult = NonNullable<Awaited<ReturnType<typeof getPartido>>>;
export type GetPartidoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Partidos by key */
export function injectGetPartido<
  TData = Awaited<ReturnType<typeof getPartido>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetPartidoParams | (() => GetPartidoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getPartido>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getPartido>>, TError, TData>>;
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
    return getGetPartidoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replacePartido = (
  id: number,
  partidoEscritura: PartidoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Partidos(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: partidoEscritura,
      signal,
    },
    options,
  );
};

export const getReplacePartidoMutationKey = () => ['replacePartido'] as const;

export const getReplacePartidoMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replacePartido>>,
      TError,
      ReplacePartidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replacePartido>>,
  TError,
  ReplacePartidoMutationVariables,
  TContext
> => {
  const mutationKey = getReplacePartidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replacePartido>>, ReplacePartidoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replacePartido(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplacePartidoMutationResult = NonNullable<Awaited<ReturnType<typeof replacePartido>>>;
export type ReplacePartidoMutationBody = PartidoEscritura;
export type ReplacePartidoMutationError = ErroresValidacion | void;
export type ReplacePartidoMutationVariables = { id: number; data: PartidoEscritura };

/** @summary Reemplaza un/a Partido existente (todas sus propiedades). */
export const injectReplacePartido = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replacePartido>>,
    TError,
    ReplacePartidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replacePartido>>,
  TError,
  ReplacePartidoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replacePartidoMutationOptions = getReplacePartidoMutationOptions(http, options);

  return injectMutation(() => replacePartidoMutationOptions);
};
export const deletePartido = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Partidos(${id})`, method: 'DELETE', signal }, options);
};

export const getDeletePartidoMutationKey = () => ['deletePartido'] as const;

export const getDeletePartidoMutationOptions = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deletePartido>>,
      TError,
      DeletePartidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deletePartido>>,
  TError,
  DeletePartidoMutationVariables,
  TContext
> => {
  const mutationKey = getDeletePartidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deletePartido>>, DeletePartidoMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deletePartido(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeletePartidoMutationResult = NonNullable<Awaited<ReturnType<typeof deletePartido>>>;

export type DeletePartidoMutationError = void | ErroresValidacion | ErrorResponse;
export type DeletePartidoMutationVariables = { id: number };

/** @summary Delete entity from Partidos */
export const injectDeletePartido = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deletePartido>>,
    TError,
    DeletePartidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deletePartido>>,
  TError,
  DeletePartidoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deletePartidoMutationOptions = getDeletePartidoMutationOptions(http, options);

  return injectMutation(() => deletePartidoMutationOptions);
};
export const updatePartido = (
  id: number,
  partidoEscritura: PartidoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Partidos(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: partidoEscritura,
      signal,
    },
    options,
  );
};

export const getUpdatePartidoMutationKey = () => ['updatePartido'] as const;

export const getUpdatePartidoMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updatePartido>>,
      TError,
      UpdatePartidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updatePartido>>,
  TError,
  UpdatePartidoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdatePartidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updatePartido>>, UpdatePartidoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updatePartido(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdatePartidoMutationResult = NonNullable<Awaited<ReturnType<typeof updatePartido>>>;
export type UpdatePartidoMutationBody = PartidoEscritura;
export type UpdatePartidoMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdatePartidoMutationVariables = { id: number; data: PartidoEscritura };

/** @summary Update entity in Partidos */
export const injectUpdatePartido = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updatePartido>>,
    TError,
    UpdatePartidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updatePartido>>,
  TError,
  UpdatePartidoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updatePartidoMutationOptions = getUpdatePartidoMutationOptions(http, options);

  return injectMutation(() => updatePartidoMutationOptions);
};
export const partidosListLocalidades = (
  id: number,
  params?: PartidosListLocalidadesParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<LocalidadCollectionResponseResponse>(
    {
      url: `/simaveh/Partidos(${id})/Localidades`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getPartidosListLocalidadesQueryKey = (id: number, params?: PartidosListLocalidadesParams) => {
  return [`/simaveh/Partidos(${id})/Localidades`, ...(params ? [params] : [])] as const;
};

export const getPartidosListLocalidadesQueryOptions = <
  TData = Awaited<ReturnType<typeof partidosListLocalidades>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: PartidosListLocalidadesParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof partidosListLocalidades>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getPartidosListLocalidadesQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof partidosListLocalidades>>> = ({ signal }) =>
    partidosListLocalidades(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof partidosListLocalidades>>,
    TError,
    TData
  >;
};

export type PartidosListLocalidadesQueryResult = NonNullable<Awaited<ReturnType<typeof partidosListLocalidades>>>;
export type PartidosListLocalidadesQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Localidades from Partidos */
export function injectPartidosListLocalidades<
  TData = Awaited<ReturnType<typeof partidosListLocalidades>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: PartidosListLocalidadesParams | (() => PartidosListLocalidadesParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof partidosListLocalidades>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof partidosListLocalidades>>, TError, TData>>;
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
    return getPartidosListLocalidadesQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const partidosGetProvincia = (
  id: number,
  params?: PartidosGetProvinciaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Provincia>(
    {
      url: `/simaveh/Partidos(${id})/Provincia`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getPartidosGetProvinciaQueryKey = (id: number, params?: PartidosGetProvinciaParams) => {
  return [`/simaveh/Partidos(${id})/Provincia`, ...(params ? [params] : [])] as const;
};

export const getPartidosGetProvinciaQueryOptions = <
  TData = Awaited<ReturnType<typeof partidosGetProvincia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: PartidosGetProvinciaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof partidosGetProvincia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getPartidosGetProvinciaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof partidosGetProvincia>>> = ({ signal }) =>
    partidosGetProvincia(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof partidosGetProvincia>>,
    TError,
    TData
  >;
};

export type PartidosGetProvinciaQueryResult = NonNullable<Awaited<ReturnType<typeof partidosGetProvincia>>>;
export type PartidosGetProvinciaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Provincia from Partidos */
export function injectPartidosGetProvincia<
  TData = Awaited<ReturnType<typeof partidosGetProvincia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: PartidosGetProvinciaParams | (() => PartidosGetProvinciaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof partidosGetProvincia>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof partidosGetProvincia>>, TError, TData>>;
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
    return getPartidosGetProvinciaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const partidosUpdateRef = (
  id: number,
  navigationProperty: 'Provincia',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Partidos(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getPartidosUpdateRefMutationKey = () => ['partidosUpdateRef'] as const;

export const getPartidosUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof partidosUpdateRef>>,
      TError,
      PartidosUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof partidosUpdateRef>>,
  TError,
  PartidosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPartidosUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof partidosUpdateRef>>,
    PartidosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return partidosUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type PartidosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof partidosUpdateRef>>>;
export type PartidosUpdateRefMutationBody = ReferenceUpdate;
export type PartidosUpdateRefMutationError = ErroresValidacion | void;
export type PartidosUpdateRefMutationVariables = { id: number; navigationProperty: 'Provincia'; data: ReferenceUpdate };

/** @summary Cambia la entidad relacionada de una navegacion simple de Partido. */
export const injectPartidosUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof partidosUpdateRef>>,
    TError,
    PartidosUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof partidosUpdateRef>>,
  TError,
  PartidosUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const partidosUpdateRefMutationOptions = getPartidosUpdateRefMutationOptions(http, options);

  return injectMutation(() => partidosUpdateRefMutationOptions);
};
export const partidosCreateRef = (
  id: number,
  navigationProperty: 'Localidades',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Partidos(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getPartidosCreateRefMutationKey = () => ['partidosCreateRef'] as const;

export const getPartidosCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof partidosCreateRef>>,
      TError,
      PartidosCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof partidosCreateRef>>,
  TError,
  PartidosCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPartidosCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof partidosCreateRef>>,
    PartidosCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return partidosCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type PartidosCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof partidosCreateRef>>>;
export type PartidosCreateRefMutationBody = ReferenceCreate;
export type PartidosCreateRefMutationError = ErroresValidacion | void;
export type PartidosCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Localidades';
  data: ReferenceCreate;
};

/** @summary Agrega una entidad existente a una coleccion de Partido. */
export const injectPartidosCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof partidosCreateRef>>,
    TError,
    PartidosCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof partidosCreateRef>>,
  TError,
  PartidosCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const partidosCreateRefMutationOptions = getPartidosCreateRefMutationOptions(http, options);

  return injectMutation(() => partidosCreateRefMutationOptions);
};
