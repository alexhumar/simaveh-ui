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
  FuenteEnergia,
  FuenteEnergiaCollectionResponseResponse,
  FuenteEnergiaEscritura,
  FuentesEnergiaGetMarcaParams,
  FuentesEnergiaListRecomendacionesModeloVehiculoParams,
  GetFuenteEnergiaParams,
  ListFuenteEnergiaParams,
  Marca,
  ModeloVehiculoCollectionResponseResponse,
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
export const listFuenteEnergia = (
  params?: ListFuenteEnergiaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<FuenteEnergiaCollectionResponseResponse>(
    { url: `/simaveh/FuentesEnergia`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListFuenteEnergiaQueryKey = (params?: ListFuenteEnergiaParams) => {
  return [`/simaveh/FuentesEnergia`, ...(params ? [params] : [])] as const;
};

export const getListFuenteEnergiaQueryOptions = <
  TData = Awaited<ReturnType<typeof listFuenteEnergia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListFuenteEnergiaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListFuenteEnergiaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listFuenteEnergia>>> = ({ signal }) =>
    listFuenteEnergia(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listFuenteEnergia>>,
    TError,
    TData
  >;
};

export type ListFuenteEnergiaQueryResult = NonNullable<Awaited<ReturnType<typeof listFuenteEnergia>>>;
export type ListFuenteEnergiaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from FuentesEnergia */
export function injectListFuenteEnergia<
  TData = Awaited<ReturnType<typeof listFuenteEnergia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListFuenteEnergiaParams | (() => ListFuenteEnergiaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listFuenteEnergia>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listFuenteEnergia>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListFuenteEnergiaQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createFuenteEnergia = (
  fuenteEnergiaEscritura: FuenteEnergiaEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<FuenteEnergia>(
    {
      url: `/simaveh/FuentesEnergia`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: fuenteEnergiaEscritura,
      signal,
    },
    options,
  );
};

export const getCreateFuenteEnergiaMutationKey = () => ['createFuenteEnergia'] as const;

export const getCreateFuenteEnergiaMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createFuenteEnergia>>,
      TError,
      CreateFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createFuenteEnergia>>,
  TError,
  CreateFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getCreateFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createFuenteEnergia>>,
    CreateFuenteEnergiaMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createFuenteEnergia(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof createFuenteEnergia>>>;
export type CreateFuenteEnergiaMutationBody = FuenteEnergiaEscritura;
export type CreateFuenteEnergiaMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateFuenteEnergiaMutationVariables = { data: FuenteEnergiaEscritura };

/** @summary Add new entity to FuentesEnergia */
export const injectCreateFuenteEnergia = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createFuenteEnergia>>,
    TError,
    CreateFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createFuenteEnergia>>,
  TError,
  CreateFuenteEnergiaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createFuenteEnergiaMutationOptions = getCreateFuenteEnergiaMutationOptions(http, options);

  return injectMutation(() => createFuenteEnergiaMutationOptions);
};
export const getFuenteEnergia = (
  id: number,
  params?: GetFuenteEnergiaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<FuenteEnergia>(
    {
      url: `/simaveh/FuentesEnergia(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetFuenteEnergiaQueryKey = (id: number, params?: GetFuenteEnergiaParams) => {
  return [`/simaveh/FuentesEnergia(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetFuenteEnergiaQueryOptions = <
  TData = Awaited<ReturnType<typeof getFuenteEnergia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetFuenteEnergiaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetFuenteEnergiaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getFuenteEnergia>>> = ({ signal }) =>
    getFuenteEnergia(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getFuenteEnergia>>,
    TError,
    TData
  >;
};

export type GetFuenteEnergiaQueryResult = NonNullable<Awaited<ReturnType<typeof getFuenteEnergia>>>;
export type GetFuenteEnergiaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from FuentesEnergia by key */
export function injectGetFuenteEnergia<
  TData = Awaited<ReturnType<typeof getFuenteEnergia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetFuenteEnergiaParams | (() => GetFuenteEnergiaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getFuenteEnergia>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getFuenteEnergia>>, TError, TData>>;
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
    return getGetFuenteEnergiaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceFuenteEnergia = (
  id: number,
  fuenteEnergiaEscritura: FuenteEnergiaEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/FuentesEnergia(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: fuenteEnergiaEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceFuenteEnergiaMutationKey = () => ['replaceFuenteEnergia'] as const;

export const getReplaceFuenteEnergiaMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceFuenteEnergia>>,
      TError,
      ReplaceFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceFuenteEnergia>>,
  TError,
  ReplaceFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceFuenteEnergia>>,
    ReplaceFuenteEnergiaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceFuenteEnergia(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceFuenteEnergia>>>;
export type ReplaceFuenteEnergiaMutationBody = FuenteEnergiaEscritura;
export type ReplaceFuenteEnergiaMutationError = ErroresValidacion | void;
export type ReplaceFuenteEnergiaMutationVariables = { id: number; data: FuenteEnergiaEscritura };

/** @summary Reemplaza un/a FuenteEnergia existente (todas sus propiedades). */
export const injectReplaceFuenteEnergia = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceFuenteEnergia>>,
    TError,
    ReplaceFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceFuenteEnergia>>,
  TError,
  ReplaceFuenteEnergiaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceFuenteEnergiaMutationOptions = getReplaceFuenteEnergiaMutationOptions(http, options);

  return injectMutation(() => replaceFuenteEnergiaMutationOptions);
};
export const deleteFuenteEnergia = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/FuentesEnergia(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteFuenteEnergiaMutationKey = () => ['deleteFuenteEnergia'] as const;

export const getDeleteFuenteEnergiaMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteFuenteEnergia>>,
      TError,
      DeleteFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteFuenteEnergia>>,
  TError,
  DeleteFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteFuenteEnergia>>,
    DeleteFuenteEnergiaMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteFuenteEnergia(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteFuenteEnergia>>>;

export type DeleteFuenteEnergiaMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteFuenteEnergiaMutationVariables = { id: number };

/** @summary Delete entity from FuentesEnergia */
export const injectDeleteFuenteEnergia = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteFuenteEnergia>>,
    TError,
    DeleteFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteFuenteEnergia>>,
  TError,
  DeleteFuenteEnergiaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteFuenteEnergiaMutationOptions = getDeleteFuenteEnergiaMutationOptions(http, options);

  return injectMutation(() => deleteFuenteEnergiaMutationOptions);
};
export const updateFuenteEnergia = (
  id: number,
  fuenteEnergiaEscritura: FuenteEnergiaEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/FuentesEnergia(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: fuenteEnergiaEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateFuenteEnergiaMutationKey = () => ['updateFuenteEnergia'] as const;

export const getUpdateFuenteEnergiaMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateFuenteEnergia>>,
      TError,
      UpdateFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateFuenteEnergia>>,
  TError,
  UpdateFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateFuenteEnergia>>,
    UpdateFuenteEnergiaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateFuenteEnergia(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof updateFuenteEnergia>>>;
export type UpdateFuenteEnergiaMutationBody = FuenteEnergiaEscritura;
export type UpdateFuenteEnergiaMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateFuenteEnergiaMutationVariables = { id: number; data: FuenteEnergiaEscritura };

/** @summary Update entity in FuentesEnergia */
export const injectUpdateFuenteEnergia = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateFuenteEnergia>>,
    TError,
    UpdateFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateFuenteEnergia>>,
  TError,
  UpdateFuenteEnergiaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateFuenteEnergiaMutationOptions = getUpdateFuenteEnergiaMutationOptions(http, options);

  return injectMutation(() => updateFuenteEnergiaMutationOptions);
};
export const fuentesEnergiaGetMarca = (
  id: number,
  params?: FuentesEnergiaGetMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Marca>(
    {
      url: `/simaveh/FuentesEnergia(${id})/Marca`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getFuentesEnergiaGetMarcaQueryKey = (id: number, params?: FuentesEnergiaGetMarcaParams) => {
  return [`/simaveh/FuentesEnergia(${id})/Marca`, ...(params ? [params] : [])] as const;
};

export const getFuentesEnergiaGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: FuentesEnergiaGetMarcaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getFuentesEnergiaGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>> = ({ signal }) =>
    fuentesEnergiaGetMarca(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>,
    TError,
    TData
  >;
};

export type FuentesEnergiaGetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>>;
export type FuentesEnergiaGetMarcaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Marca from FuentesEnergia */
export function injectFuentesEnergiaGetMarca<
  TData = Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: FuentesEnergiaGetMarcaParams | (() => FuentesEnergiaGetMarcaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>, TError, TData>>;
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
    return getFuentesEnergiaGetMarcaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const fuentesEnergiaListRecomendacionesModeloVehiculo = (
  id: number,
  params?: FuentesEnergiaListRecomendacionesModeloVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculoCollectionResponseResponse>(
    {
      url: `/simaveh/FuentesEnergia(${id})/RecomendacionesModeloVehiculo`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getFuentesEnergiaListRecomendacionesModeloVehiculoQueryKey = (
  id: number,
  params?: FuentesEnergiaListRecomendacionesModeloVehiculoParams,
) => {
  return [`/simaveh/FuentesEnergia(${id})/RecomendacionesModeloVehiculo`, ...(params ? [params] : [])] as const;
};

export const getFuentesEnergiaListRecomendacionesModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: FuentesEnergiaListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getFuentesEnergiaListRecomendacionesModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>> = ({
    signal,
  }) => fuentesEnergiaListRecomendacionesModeloVehiculo(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
    TError,
    TData
  >;
};

export type FuentesEnergiaListRecomendacionesModeloVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>
>;
export type FuentesEnergiaListRecomendacionesModeloVehiculoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get RecomendacionesModeloVehiculo from FuentesEnergia */
export function injectFuentesEnergiaListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?:
    | FuentesEnergiaListRecomendacionesModeloVehiculoParams
    | (() => FuentesEnergiaListRecomendacionesModeloVehiculoParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>, TError, TData>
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
    return getFuentesEnergiaListRecomendacionesModeloVehiculoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const fuentesEnergiaDeleteRef = (
  id: number,
  navigationProperty: 'RecomendacionesModeloVehiculo',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/FuentesEnergia(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getFuentesEnergiaDeleteRefMutationKey = () => ['fuentesEnergiaDeleteRef'] as const;

export const getFuentesEnergiaDeleteRefMutationOptions = <TError = void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>,
      TError,
      FuentesEnergiaDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>,
  TError,
  FuentesEnergiaDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getFuentesEnergiaDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>,
    FuentesEnergiaDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return fuentesEnergiaDeleteRef(id, navigationProperty, idRelacionado, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type FuentesEnergiaDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>>;

export type FuentesEnergiaDeleteRefMutationError = void;
export type FuentesEnergiaDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de FuenteEnergia. */
export const injectFuentesEnergiaDeleteRef = <TError = void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>,
    TError,
    FuentesEnergiaDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>,
  TError,
  FuentesEnergiaDeleteRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const fuentesEnergiaDeleteRefMutationOptions = getFuentesEnergiaDeleteRefMutationOptions(http, options);

  return injectMutation(() => fuentesEnergiaDeleteRefMutationOptions);
};
export const fuentesEnergiaUpdateRef = (
  id: number,
  navigationProperty: 'Marca' | 'TipoFuenteEnergia',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/FuentesEnergia(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getFuentesEnergiaUpdateRefMutationKey = () => ['fuentesEnergiaUpdateRef'] as const;

export const getFuentesEnergiaUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>,
      TError,
      FuentesEnergiaUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>,
  TError,
  FuentesEnergiaUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getFuentesEnergiaUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>,
    FuentesEnergiaUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return fuentesEnergiaUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type FuentesEnergiaUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>>;
export type FuentesEnergiaUpdateRefMutationBody = ReferenceUpdate;
export type FuentesEnergiaUpdateRefMutationError = ErroresValidacion | void;
export type FuentesEnergiaUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Marca' | 'TipoFuenteEnergia';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de FuenteEnergia. */
export const injectFuentesEnergiaUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>,
    TError,
    FuentesEnergiaUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>,
  TError,
  FuentesEnergiaUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const fuentesEnergiaUpdateRefMutationOptions = getFuentesEnergiaUpdateRefMutationOptions(http, options);

  return injectMutation(() => fuentesEnergiaUpdateRefMutationOptions);
};
export const fuentesEnergiaCreateRef = (
  id: number,
  navigationProperty: 'RecomendacionesModeloVehiculo',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/FuentesEnergia(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getFuentesEnergiaCreateRefMutationKey = () => ['fuentesEnergiaCreateRef'] as const;

export const getFuentesEnergiaCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>,
      TError,
      FuentesEnergiaCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>,
  TError,
  FuentesEnergiaCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getFuentesEnergiaCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>,
    FuentesEnergiaCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return fuentesEnergiaCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type FuentesEnergiaCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>>;
export type FuentesEnergiaCreateRefMutationBody = ReferenceCreate;
export type FuentesEnergiaCreateRefMutationError = ErroresValidacion | void;
export type FuentesEnergiaCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  data: ReferenceCreate;
};

/** @summary Agrega una entidad existente a una coleccion de FuenteEnergia. */
export const injectFuentesEnergiaCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>,
    TError,
    FuentesEnergiaCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>,
  TError,
  FuentesEnergiaCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const fuentesEnergiaCreateRefMutationOptions = getFuentesEnergiaCreateRefMutationOptions(http, options);

  return injectMutation(() => fuentesEnergiaCreateRefMutationOptions);
};
