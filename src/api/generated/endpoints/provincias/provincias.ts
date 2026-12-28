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
  GetProvinciaParams,
  ListProvinciaParams,
  Pais,
  PartidoCollectionResponseResponse,
  Provincia,
  ProvinciaCollectionResponseResponse,
  ProvinciaEscritura,
  ProvinciasGetPaisParams,
  ProvinciasListPartidosParams,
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
export const listProvincia = (
  params?: ListProvinciaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ProvinciaCollectionResponseResponse>(
    { url: `/simaveh/Provincias`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListProvinciaQueryKey = (params?: ListProvinciaParams) => {
  return [`/simaveh/Provincias`, ...(params ? [params] : [])] as const;
};

export const getListProvinciaQueryOptions = <
  TData = Awaited<ReturnType<typeof listProvincia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListProvinciaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listProvincia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListProvinciaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listProvincia>>> = ({ signal }) =>
    listProvincia(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listProvincia>>,
    TError,
    TData
  >;
};

export type ListProvinciaQueryResult = NonNullable<Awaited<ReturnType<typeof listProvincia>>>;
export type ListProvinciaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Provincias */
export function injectListProvincia<
  TData = Awaited<ReturnType<typeof listProvincia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListProvinciaParams | (() => ListProvinciaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listProvincia>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listProvincia>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListProvinciaQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createProvincia = (
  provinciaEscritura: ProvinciaEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Provincia>(
    {
      url: `/simaveh/Provincias`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: provinciaEscritura,
      signal,
    },
    options,
  );
};

export const getCreateProvinciaMutationKey = () => ['createProvincia'] as const;

export const getCreateProvinciaMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createProvincia>>,
      TError,
      CreateProvinciaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createProvincia>>,
  TError,
  CreateProvinciaMutationVariables,
  TContext
> => {
  const mutationKey = getCreateProvinciaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createProvincia>>, CreateProvinciaMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createProvincia(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateProvinciaMutationResult = NonNullable<Awaited<ReturnType<typeof createProvincia>>>;
export type CreateProvinciaMutationBody = ProvinciaEscritura;
export type CreateProvinciaMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateProvinciaMutationVariables = { data: ProvinciaEscritura };

/** @summary Add new entity to Provincias */
export const injectCreateProvincia = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createProvincia>>,
    TError,
    CreateProvinciaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createProvincia>>,
  TError,
  CreateProvinciaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createProvinciaMutationOptions = getCreateProvinciaMutationOptions(http, options);

  return injectMutation(() => createProvinciaMutationOptions);
};
export const getProvincia = (
  id: number,
  params?: GetProvinciaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Provincia>(
    {
      url: `/simaveh/Provincias(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetProvinciaQueryKey = (id: number, params?: GetProvinciaParams) => {
  return [`/simaveh/Provincias(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetProvinciaQueryOptions = <
  TData = Awaited<ReturnType<typeof getProvincia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetProvinciaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getProvincia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetProvinciaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getProvincia>>> = ({ signal }) =>
    getProvincia(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getProvincia>>,
    TError,
    TData
  >;
};

export type GetProvinciaQueryResult = NonNullable<Awaited<ReturnType<typeof getProvincia>>>;
export type GetProvinciaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Provincias by key */
export function injectGetProvincia<
  TData = Awaited<ReturnType<typeof getProvincia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetProvinciaParams | (() => GetProvinciaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getProvincia>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getProvincia>>, TError, TData>>;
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
    return getGetProvinciaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceProvincia = (
  id: number,
  provinciaEscritura: ProvinciaEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Provincias(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: provinciaEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceProvinciaMutationKey = () => ['replaceProvincia'] as const;

export const getReplaceProvinciaMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceProvincia>>,
      TError,
      ReplaceProvinciaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceProvincia>>,
  TError,
  ReplaceProvinciaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceProvinciaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceProvincia>>,
    ReplaceProvinciaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceProvincia(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceProvinciaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceProvincia>>>;
export type ReplaceProvinciaMutationBody = ProvinciaEscritura;
export type ReplaceProvinciaMutationError = ErroresValidacion | void;
export type ReplaceProvinciaMutationVariables = { id: number; data: ProvinciaEscritura };

/** @summary Reemplaza un/a Provincia existente (todas sus propiedades). */
export const injectReplaceProvincia = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceProvincia>>,
    TError,
    ReplaceProvinciaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceProvincia>>,
  TError,
  ReplaceProvinciaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceProvinciaMutationOptions = getReplaceProvinciaMutationOptions(http, options);

  return injectMutation(() => replaceProvinciaMutationOptions);
};
export const deleteProvincia = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Provincias(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteProvinciaMutationKey = () => ['deleteProvincia'] as const;

export const getDeleteProvinciaMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteProvincia>>,
      TError,
      DeleteProvinciaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteProvincia>>,
  TError,
  DeleteProvinciaMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteProvinciaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteProvincia>>, DeleteProvinciaMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteProvincia(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteProvinciaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteProvincia>>>;

export type DeleteProvinciaMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteProvinciaMutationVariables = { id: number };

/** @summary Delete entity from Provincias */
export const injectDeleteProvincia = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteProvincia>>,
    TError,
    DeleteProvinciaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteProvincia>>,
  TError,
  DeleteProvinciaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteProvinciaMutationOptions = getDeleteProvinciaMutationOptions(http, options);

  return injectMutation(() => deleteProvinciaMutationOptions);
};
export const updateProvincia = (
  id: number,
  provinciaEscritura: ProvinciaEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Provincias(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: provinciaEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateProvinciaMutationKey = () => ['updateProvincia'] as const;

export const getUpdateProvinciaMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateProvincia>>,
      TError,
      UpdateProvinciaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateProvincia>>,
  TError,
  UpdateProvinciaMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateProvinciaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateProvincia>>, UpdateProvinciaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateProvincia(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateProvinciaMutationResult = NonNullable<Awaited<ReturnType<typeof updateProvincia>>>;
export type UpdateProvinciaMutationBody = ProvinciaEscritura;
export type UpdateProvinciaMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateProvinciaMutationVariables = { id: number; data: ProvinciaEscritura };

/** @summary Update entity in Provincias */
export const injectUpdateProvincia = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateProvincia>>,
    TError,
    UpdateProvinciaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateProvincia>>,
  TError,
  UpdateProvinciaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateProvinciaMutationOptions = getUpdateProvinciaMutationOptions(http, options);

  return injectMutation(() => updateProvinciaMutationOptions);
};
export const provinciasGetPais = (
  id: number,
  params?: ProvinciasGetPaisParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Pais>(
    {
      url: `/simaveh/Provincias(${id})/Pais`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getProvinciasGetPaisQueryKey = (id: number, params?: ProvinciasGetPaisParams) => {
  return [`/simaveh/Provincias(${id})/Pais`, ...(params ? [params] : [])] as const;
};

export const getProvinciasGetPaisQueryOptions = <
  TData = Awaited<ReturnType<typeof provinciasGetPais>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ProvinciasGetPaisParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof provinciasGetPais>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getProvinciasGetPaisQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof provinciasGetPais>>> = ({ signal }) =>
    provinciasGetPais(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof provinciasGetPais>>,
    TError,
    TData
  >;
};

export type ProvinciasGetPaisQueryResult = NonNullable<Awaited<ReturnType<typeof provinciasGetPais>>>;
export type ProvinciasGetPaisQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Pais from Provincias */
export function injectProvinciasGetPais<
  TData = Awaited<ReturnType<typeof provinciasGetPais>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: ProvinciasGetPaisParams | (() => ProvinciasGetPaisParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof provinciasGetPais>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof provinciasGetPais>>, TError, TData>>;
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
    return getProvinciasGetPaisQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const provinciasListPartidos = (
  id: number,
  params?: ProvinciasListPartidosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PartidoCollectionResponseResponse>(
    {
      url: `/simaveh/Provincias(${id})/Partidos`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getProvinciasListPartidosQueryKey = (id: number, params?: ProvinciasListPartidosParams) => {
  return [`/simaveh/Provincias(${id})/Partidos`, ...(params ? [params] : [])] as const;
};

export const getProvinciasListPartidosQueryOptions = <
  TData = Awaited<ReturnType<typeof provinciasListPartidos>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ProvinciasListPartidosParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof provinciasListPartidos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getProvinciasListPartidosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof provinciasListPartidos>>> = ({ signal }) =>
    provinciasListPartidos(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof provinciasListPartidos>>,
    TError,
    TData
  >;
};

export type ProvinciasListPartidosQueryResult = NonNullable<Awaited<ReturnType<typeof provinciasListPartidos>>>;
export type ProvinciasListPartidosQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Partidos from Provincias */
export function injectProvinciasListPartidos<
  TData = Awaited<ReturnType<typeof provinciasListPartidos>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: ProvinciasListPartidosParams | (() => ProvinciasListPartidosParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof provinciasListPartidos>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof provinciasListPartidos>>, TError, TData>>;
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
    return getProvinciasListPartidosQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const provinciasUpdateRef = (
  id: number,
  navigationProperty: 'Pais',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Provincias(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getProvinciasUpdateRefMutationKey = () => ['provinciasUpdateRef'] as const;

export const getProvinciasUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof provinciasUpdateRef>>,
      TError,
      ProvinciasUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof provinciasUpdateRef>>,
  TError,
  ProvinciasUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getProvinciasUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof provinciasUpdateRef>>,
    ProvinciasUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return provinciasUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ProvinciasUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof provinciasUpdateRef>>>;
export type ProvinciasUpdateRefMutationBody = ReferenceUpdate;
export type ProvinciasUpdateRefMutationError = ErroresValidacion | void;
export type ProvinciasUpdateRefMutationVariables = { id: number; navigationProperty: 'Pais'; data: ReferenceUpdate };

/** @summary Cambia la entidad relacionada de una navegacion simple de Provincia. */
export const injectProvinciasUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof provinciasUpdateRef>>,
    TError,
    ProvinciasUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof provinciasUpdateRef>>,
  TError,
  ProvinciasUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const provinciasUpdateRefMutationOptions = getProvinciasUpdateRefMutationOptions(http, options);

  return injectMutation(() => provinciasUpdateRefMutationOptions);
};
export const provinciasCreateRef = (
  id: number,
  navigationProperty: 'Partidos',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Provincias(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getProvinciasCreateRefMutationKey = () => ['provinciasCreateRef'] as const;

export const getProvinciasCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof provinciasCreateRef>>,
      TError,
      ProvinciasCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof provinciasCreateRef>>,
  TError,
  ProvinciasCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getProvinciasCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof provinciasCreateRef>>,
    ProvinciasCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return provinciasCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ProvinciasCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof provinciasCreateRef>>>;
export type ProvinciasCreateRefMutationBody = ReferenceCreate;
export type ProvinciasCreateRefMutationError = ErroresValidacion | void;
export type ProvinciasCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Partidos';
  data: ReferenceCreate;
};

/** @summary Agrega una entidad existente a una coleccion de Provincia. */
export const injectProvinciasCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof provinciasCreateRef>>,
    TError,
    ProvinciasCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof provinciasCreateRef>>,
  TError,
  ProvinciasCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const provinciasCreateRefMutationOptions = getProvinciasCreateRefMutationOptions(http, options);

  return injectMutation(() => provinciasCreateRefMutationOptions);
};
