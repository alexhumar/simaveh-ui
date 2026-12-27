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
  Aceite,
  AceiteCollectionResponseResponse,
  AceitesListRecomendacionesModeloVehiculoParams,
  ErrorResponse,
  ErroresValidacion,
  GetAceiteParams,
  ListAceiteParams,
  ModeloVehiculoCollectionResponseResponse,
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
export const listAceite = (
  params?: ListAceiteParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<AceiteCollectionResponseResponse>(
    { url: `/simaveh/Aceites`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListAceiteQueryKey = (params?: ListAceiteParams) => {
  return [`/simaveh/Aceites`, ...(params ? [params] : [])] as const;
};

export const getListAceiteQueryOptions = <
  TData = Awaited<ReturnType<typeof listAceite>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListAceiteParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listAceite>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListAceiteQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listAceite>>> = ({ signal }) =>
    listAceite(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listAceite>>,
    TError,
    TData
  >;
};

export type ListAceiteQueryResult = NonNullable<Awaited<ReturnType<typeof listAceite>>>;
export type ListAceiteQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Aceites */
export function injectListAceite<
  TData = Awaited<ReturnType<typeof listAceite>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListAceiteParams | (() => ListAceiteParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listAceite>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listAceite>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListAceiteQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createAceite = (aceite: Aceite, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<Aceite>(
    { url: `/simaveh/Aceites`, method: 'POST', headers: { 'Content-Type': 'application/json' }, data: aceite, signal },
    options,
  );
};

export const getCreateAceiteMutationKey = () => ['createAceite'] as const;

export const getCreateAceiteMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createAceite>>,
      TError,
      CreateAceiteMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof createAceite>>, TError, CreateAceiteMutationVariables, TContext> => {
  const mutationKey = getCreateAceiteMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createAceite>>, CreateAceiteMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createAceite(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateAceiteMutationResult = NonNullable<Awaited<ReturnType<typeof createAceite>>>;
export type CreateAceiteMutationBody = Aceite;
export type CreateAceiteMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateAceiteMutationVariables = { data: Aceite };

/** @summary Add new entity to Aceites */
export const injectCreateAceite = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createAceite>>,
    TError,
    CreateAceiteMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof createAceite>>, TError, CreateAceiteMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const createAceiteMutationOptions = getCreateAceiteMutationOptions(http, options);

  return injectMutation(() => createAceiteMutationOptions);
};
export const getAceite = (
  id: number,
  params?: GetAceiteParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Aceite>(
    { url: `/simaveh/Aceites(${id})`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getGetAceiteQueryKey = (id: number, params?: GetAceiteParams) => {
  return [`/simaveh/Aceites(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetAceiteQueryOptions = <
  TData = Awaited<ReturnType<typeof getAceite>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetAceiteParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getAceite>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetAceiteQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getAceite>>> = ({ signal }) =>
    getAceite(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getAceite>>,
    TError,
    TData
  >;
};

export type GetAceiteQueryResult = NonNullable<Awaited<ReturnType<typeof getAceite>>>;
export type GetAceiteQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Aceites by key */
export function injectGetAceite<
  TData = Awaited<ReturnType<typeof getAceite>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetAceiteParams | (() => GetAceiteParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getAceite>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getAceite>>, TError, TData>>;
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
    return getGetAceiteQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceAceite = (
  id: number,
  aceite: Aceite,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Aceites(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: aceite,
      signal,
    },
    options,
  );
};

export const getReplaceAceiteMutationKey = () => ['replaceAceite'] as const;

export const getReplaceAceiteMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceAceite>>,
      TError,
      ReplaceAceiteMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceAceite>>,
  TError,
  ReplaceAceiteMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceAceiteMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceAceite>>, ReplaceAceiteMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceAceite(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceAceiteMutationResult = NonNullable<Awaited<ReturnType<typeof replaceAceite>>>;
export type ReplaceAceiteMutationBody = Aceite;
export type ReplaceAceiteMutationError = ErroresValidacion | void;
export type ReplaceAceiteMutationVariables = { id: number; data: Aceite };

/** @summary Reemplaza un/a Aceite existente (todas sus propiedades). */
export const injectReplaceAceite = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceAceite>>,
    TError,
    ReplaceAceiteMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceAceite>>,
  TError,
  ReplaceAceiteMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceAceiteMutationOptions = getReplaceAceiteMutationOptions(http, options);

  return injectMutation(() => replaceAceiteMutationOptions);
};
export const deleteAceite = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Aceites(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteAceiteMutationKey = () => ['deleteAceite'] as const;

export const getDeleteAceiteMutationOptions = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteAceite>>,
      TError,
      DeleteAceiteMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof deleteAceite>>, TError, DeleteAceiteMutationVariables, TContext> => {
  const mutationKey = getDeleteAceiteMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteAceite>>, DeleteAceiteMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteAceite(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteAceiteMutationResult = NonNullable<Awaited<ReturnType<typeof deleteAceite>>>;

export type DeleteAceiteMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteAceiteMutationVariables = { id: number };

/** @summary Delete entity from Aceites */
export const injectDeleteAceite = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteAceite>>,
    TError,
    DeleteAceiteMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof deleteAceite>>, TError, DeleteAceiteMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const deleteAceiteMutationOptions = getDeleteAceiteMutationOptions(http, options);

  return injectMutation(() => deleteAceiteMutationOptions);
};
export const updateAceite = (
  id: number,
  aceite: Aceite,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Aceites(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: aceite,
      signal,
    },
    options,
  );
};

export const getUpdateAceiteMutationKey = () => ['updateAceite'] as const;

export const getUpdateAceiteMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateAceite>>,
      TError,
      UpdateAceiteMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof updateAceite>>, TError, UpdateAceiteMutationVariables, TContext> => {
  const mutationKey = getUpdateAceiteMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateAceite>>, UpdateAceiteMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateAceite(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateAceiteMutationResult = NonNullable<Awaited<ReturnType<typeof updateAceite>>>;
export type UpdateAceiteMutationBody = Aceite;
export type UpdateAceiteMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateAceiteMutationVariables = { id: number; data: Aceite };

/** @summary Update entity in Aceites */
export const injectUpdateAceite = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateAceite>>,
    TError,
    UpdateAceiteMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof updateAceite>>, TError, UpdateAceiteMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const updateAceiteMutationOptions = getUpdateAceiteMutationOptions(http, options);

  return injectMutation(() => updateAceiteMutationOptions);
};
export const aceitesListRecomendacionesModeloVehiculo = (
  id: number,
  params?: AceitesListRecomendacionesModeloVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculoCollectionResponseResponse>(
    {
      url: `/simaveh/Aceites(${id})/RecomendacionesModeloVehiculo`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getAceitesListRecomendacionesModeloVehiculoQueryKey = (
  id: number,
  params?: AceitesListRecomendacionesModeloVehiculoParams,
) => {
  return [`/simaveh/Aceites(${id})/RecomendacionesModeloVehiculo`, ...(params ? [params] : [])] as const;
};

export const getAceitesListRecomendacionesModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: AceitesListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getAceitesListRecomendacionesModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>> = ({ signal }) =>
    aceitesListRecomendacionesModeloVehiculo(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
    TError,
    TData
  >;
};

export type AceitesListRecomendacionesModeloVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>
>;
export type AceitesListRecomendacionesModeloVehiculoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get RecomendacionesModeloVehiculo from Aceites */
export function injectAceitesListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?:
    AceitesListRecomendacionesModeloVehiculoParams | (() => AceitesListRecomendacionesModeloVehiculoParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>, TError, TData>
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
    return getAceitesListRecomendacionesModeloVehiculoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const aceitesDeleteRef = (
  id: number,
  navigationProperty: 'RecomendacionesModeloVehiculo',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/Aceites(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getAceitesDeleteRefMutationKey = () => ['aceitesDeleteRef'] as const;

export const getAceitesDeleteRefMutationOptions = <TError = void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof aceitesDeleteRef>>,
      TError,
      AceitesDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof aceitesDeleteRef>>,
  TError,
  AceitesDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getAceitesDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof aceitesDeleteRef>>,
    AceitesDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return aceitesDeleteRef(id, navigationProperty, idRelacionado, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type AceitesDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof aceitesDeleteRef>>>;

export type AceitesDeleteRefMutationError = void;
export type AceitesDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de Aceite. */
export const injectAceitesDeleteRef = <TError = void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof aceitesDeleteRef>>,
    TError,
    AceitesDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof aceitesDeleteRef>>,
  TError,
  AceitesDeleteRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const aceitesDeleteRefMutationOptions = getAceitesDeleteRefMutationOptions(http, options);

  return injectMutation(() => aceitesDeleteRefMutationOptions);
};
export const aceitesCreateRef = (
  id: number,
  navigationProperty: 'RecomendacionesModeloVehiculo',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Aceites(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getAceitesCreateRefMutationKey = () => ['aceitesCreateRef'] as const;

export const getAceitesCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof aceitesCreateRef>>,
      TError,
      AceitesCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof aceitesCreateRef>>,
  TError,
  AceitesCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getAceitesCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof aceitesCreateRef>>,
    AceitesCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return aceitesCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type AceitesCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof aceitesCreateRef>>>;
export type AceitesCreateRefMutationBody = ReferenceCreate;
export type AceitesCreateRefMutationError = ErroresValidacion | void;
export type AceitesCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  data: ReferenceCreate;
};

/** @summary Agrega una entidad existente a una coleccion de Aceite. */
export const injectAceitesCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof aceitesCreateRef>>,
    TError,
    AceitesCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof aceitesCreateRef>>,
  TError,
  AceitesCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const aceitesCreateRefMutationOptions = getAceitesCreateRefMutationOptions(http, options);

  return injectMutation(() => aceitesCreateRefMutationOptions);
};
