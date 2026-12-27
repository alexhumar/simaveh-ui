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
  GetPaisParams,
  ListPaisParams,
  Pais,
  PaisCollectionResponseResponse,
  PaisesListProvinciasParams,
  ProvinciaCollectionResponseResponse,
  ReferenceCreate,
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
export const listPais = (
  params?: ListPaisParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PaisCollectionResponseResponse>(
    { url: `/simaveh/Paises`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListPaisQueryKey = (params?: ListPaisParams) => {
  return [`/simaveh/Paises`, ...(params ? [params] : [])] as const;
};

export const getListPaisQueryOptions = <
  TData = Awaited<ReturnType<typeof listPais>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListPaisParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listPais>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListPaisQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listPais>>> = ({ signal }) => listPais(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listPais>>,
    TError,
    TData
  >;
};

export type ListPaisQueryResult = NonNullable<Awaited<ReturnType<typeof listPais>>>;
export type ListPaisQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Paises */
export function injectListPais<
  TData = Awaited<ReturnType<typeof listPais>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListPaisParams | (() => ListPaisParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listPais>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listPais>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListPaisQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createPais = (pais: Pais, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<Pais>(
    { url: `/simaveh/Paises`, method: 'POST', headers: { 'Content-Type': 'application/json' }, data: pais, signal },
    options,
  );
};

export const getCreatePaisMutationKey = () => ['createPais'] as const;

export const getCreatePaisMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createPais>>,
      TError,
      CreatePaisMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof createPais>>, TError, CreatePaisMutationVariables, TContext> => {
  const mutationKey = getCreatePaisMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createPais>>, CreatePaisMutationVariables> = (props) => {
    const { data } = props ?? {};

    return createPais(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreatePaisMutationResult = NonNullable<Awaited<ReturnType<typeof createPais>>>;
export type CreatePaisMutationBody = Pais;
export type CreatePaisMutationError = ErroresValidacion | void | ErrorResponse;
export type CreatePaisMutationVariables = { data: Pais };

/** @summary Add new entity to Paises */
export const injectCreatePais = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createPais>>,
    TError,
    CreatePaisMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof createPais>>, TError, CreatePaisMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const createPaisMutationOptions = getCreatePaisMutationOptions(http, options);

  return injectMutation(() => createPaisMutationOptions);
};
export const getPais = (
  id: number,
  params?: GetPaisParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Pais>(
    { url: `/simaveh/Paises(${id})`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getGetPaisQueryKey = (id: number, params?: GetPaisParams) => {
  return [`/simaveh/Paises(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetPaisQueryOptions = <
  TData = Awaited<ReturnType<typeof getPais>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetPaisParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getPais>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetPaisQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPais>>> = ({ signal }) => getPais(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getPais>>,
    TError,
    TData
  >;
};

export type GetPaisQueryResult = NonNullable<Awaited<ReturnType<typeof getPais>>>;
export type GetPaisQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Paises by key */
export function injectGetPais<
  TData = Awaited<ReturnType<typeof getPais>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetPaisParams | (() => GetPaisParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getPais>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getPais>>, TError, TData>>;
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
    return getGetPaisQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replacePais = (
  id: number,
  pais: Pais,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Paises(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: pais,
      signal,
    },
    options,
  );
};

export const getReplacePaisMutationKey = () => ['replacePais'] as const;

export const getReplacePaisMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replacePais>>,
      TError,
      ReplacePaisMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof replacePais>>, TError, ReplacePaisMutationVariables, TContext> => {
  const mutationKey = getReplacePaisMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replacePais>>, ReplacePaisMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replacePais(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplacePaisMutationResult = NonNullable<Awaited<ReturnType<typeof replacePais>>>;
export type ReplacePaisMutationBody = Pais;
export type ReplacePaisMutationError = ErroresValidacion | void;
export type ReplacePaisMutationVariables = { id: number; data: Pais };

/** @summary Reemplaza un/a Pais existente (todas sus propiedades). */
export const injectReplacePais = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replacePais>>,
    TError,
    ReplacePaisMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof replacePais>>, TError, ReplacePaisMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const replacePaisMutationOptions = getReplacePaisMutationOptions(http, options);

  return injectMutation(() => replacePaisMutationOptions);
};
export const deletePais = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Paises(${id})`, method: 'DELETE', signal }, options);
};

export const getDeletePaisMutationKey = () => ['deletePais'] as const;

export const getDeletePaisMutationOptions = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deletePais>>,
      TError,
      DeletePaisMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof deletePais>>, TError, DeletePaisMutationVariables, TContext> => {
  const mutationKey = getDeletePaisMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deletePais>>, DeletePaisMutationVariables> = (props) => {
    const { id } = props ?? {};

    return deletePais(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeletePaisMutationResult = NonNullable<Awaited<ReturnType<typeof deletePais>>>;

export type DeletePaisMutationError = void | ErroresValidacion | ErrorResponse;
export type DeletePaisMutationVariables = { id: number };

/** @summary Delete entity from Paises */
export const injectDeletePais = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deletePais>>,
    TError,
    DeletePaisMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof deletePais>>, TError, DeletePaisMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const deletePaisMutationOptions = getDeletePaisMutationOptions(http, options);

  return injectMutation(() => deletePaisMutationOptions);
};
export const updatePais = (
  id: number,
  pais: Pais,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Paises(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: pais,
      signal,
    },
    options,
  );
};

export const getUpdatePaisMutationKey = () => ['updatePais'] as const;

export const getUpdatePaisMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updatePais>>,
      TError,
      UpdatePaisMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof updatePais>>, TError, UpdatePaisMutationVariables, TContext> => {
  const mutationKey = getUpdatePaisMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updatePais>>, UpdatePaisMutationVariables> = (props) => {
    const { id, data } = props ?? {};

    return updatePais(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdatePaisMutationResult = NonNullable<Awaited<ReturnType<typeof updatePais>>>;
export type UpdatePaisMutationBody = Pais;
export type UpdatePaisMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdatePaisMutationVariables = { id: number; data: Pais };

/** @summary Update entity in Paises */
export const injectUpdatePais = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updatePais>>,
    TError,
    UpdatePaisMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof updatePais>>, TError, UpdatePaisMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const updatePaisMutationOptions = getUpdatePaisMutationOptions(http, options);

  return injectMutation(() => updatePaisMutationOptions);
};
export const paisesListProvincias = (
  id: number,
  params?: PaisesListProvinciasParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ProvinciaCollectionResponseResponse>(
    {
      url: `/simaveh/Paises(${id})/Provincias`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getPaisesListProvinciasQueryKey = (id: number, params?: PaisesListProvinciasParams) => {
  return [`/simaveh/Paises(${id})/Provincias`, ...(params ? [params] : [])] as const;
};

export const getPaisesListProvinciasQueryOptions = <
  TData = Awaited<ReturnType<typeof paisesListProvincias>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: PaisesListProvinciasParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof paisesListProvincias>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getPaisesListProvinciasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof paisesListProvincias>>> = ({ signal }) =>
    paisesListProvincias(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof paisesListProvincias>>,
    TError,
    TData
  >;
};

export type PaisesListProvinciasQueryResult = NonNullable<Awaited<ReturnType<typeof paisesListProvincias>>>;
export type PaisesListProvinciasQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Provincias from Paises */
export function injectPaisesListProvincias<
  TData = Awaited<ReturnType<typeof paisesListProvincias>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: PaisesListProvinciasParams | (() => PaisesListProvinciasParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof paisesListProvincias>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof paisesListProvincias>>, TError, TData>>;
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
    return getPaisesListProvinciasQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const paisesCreateRef = (
  id: number,
  navigationProperty: 'Provincias',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Paises(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getPaisesCreateRefMutationKey = () => ['paisesCreateRef'] as const;

export const getPaisesCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof paisesCreateRef>>,
      TError,
      PaisesCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof paisesCreateRef>>,
  TError,
  PaisesCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPaisesCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof paisesCreateRef>>, PaisesCreateRefMutationVariables> = (
    props,
  ) => {
    const { id, navigationProperty, data } = props ?? {};

    return paisesCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type PaisesCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof paisesCreateRef>>>;
export type PaisesCreateRefMutationBody = ReferenceCreate;
export type PaisesCreateRefMutationError = ErroresValidacion | void;
export type PaisesCreateRefMutationVariables = { id: number; navigationProperty: 'Provincias'; data: ReferenceCreate };

/** @summary Agrega una entidad existente a una coleccion de Pais. */
export const injectPaisesCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof paisesCreateRef>>,
    TError,
    PaisesCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof paisesCreateRef>>,
  TError,
  PaisesCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const paisesCreateRefMutationOptions = getPaisesCreateRefMutationOptions(http, options);

  return injectMutation(() => paisesCreateRefMutationOptions);
};
