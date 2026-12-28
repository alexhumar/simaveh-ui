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
  GetPiezaParams,
  ListPiezaParams,
  Pieza,
  PiezaCollectionResponseResponse,
  PiezaEscritura,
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
export const listPieza = (
  params?: ListPiezaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PiezaCollectionResponseResponse>(
    { url: `/simaveh/Piezas`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListPiezaQueryKey = (params?: ListPiezaParams) => {
  return [`/simaveh/Piezas`, ...(params ? [params] : [])] as const;
};

export const getListPiezaQueryOptions = <
  TData = Awaited<ReturnType<typeof listPieza>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListPiezaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListPiezaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listPieza>>> = ({ signal }) => listPieza(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listPieza>>,
    TError,
    TData
  >;
};

export type ListPiezaQueryResult = NonNullable<Awaited<ReturnType<typeof listPieza>>>;
export type ListPiezaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Piezas */
export function injectListPieza<
  TData = Awaited<ReturnType<typeof listPieza>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListPiezaParams | (() => ListPiezaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listPieza>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listPieza>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListPiezaQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createPieza = (
  piezaEscritura: PiezaEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Pieza>(
    {
      url: `/simaveh/Piezas`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: piezaEscritura,
      signal,
    },
    options,
  );
};

export const getCreatePiezaMutationKey = () => ['createPieza'] as const;

export const getCreatePiezaMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createPieza>>,
      TError,
      CreatePiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof createPieza>>, TError, CreatePiezaMutationVariables, TContext> => {
  const mutationKey = getCreatePiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createPieza>>, CreatePiezaMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createPieza(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreatePiezaMutationResult = NonNullable<Awaited<ReturnType<typeof createPieza>>>;
export type CreatePiezaMutationBody = PiezaEscritura;
export type CreatePiezaMutationError = ErroresValidacion | void | ErrorResponse;
export type CreatePiezaMutationVariables = { data: PiezaEscritura };

/** @summary Add new entity to Piezas */
export const injectCreatePieza = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createPieza>>,
    TError,
    CreatePiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof createPieza>>, TError, CreatePiezaMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const createPiezaMutationOptions = getCreatePiezaMutationOptions(http, options);

  return injectMutation(() => createPiezaMutationOptions);
};
export const getPieza = (
  id: number,
  params?: GetPiezaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Pieza>(
    { url: `/simaveh/Piezas(${id})`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getGetPiezaQueryKey = (id: number, params?: GetPiezaParams) => {
  return [`/simaveh/Piezas(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetPiezaQueryOptions = <
  TData = Awaited<ReturnType<typeof getPieza>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetPiezaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetPiezaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPieza>>> = ({ signal }) =>
    getPieza(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getPieza>>,
    TError,
    TData
  >;
};

export type GetPiezaQueryResult = NonNullable<Awaited<ReturnType<typeof getPieza>>>;
export type GetPiezaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Piezas by key */
export function injectGetPieza<
  TData = Awaited<ReturnType<typeof getPieza>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetPiezaParams | (() => GetPiezaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getPieza>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getPieza>>, TError, TData>>;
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
    return getGetPiezaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replacePieza = (
  id: number,
  piezaEscritura: PiezaEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Piezas(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: piezaEscritura,
      signal,
    },
    options,
  );
};

export const getReplacePiezaMutationKey = () => ['replacePieza'] as const;

export const getReplacePiezaMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replacePieza>>,
      TError,
      ReplacePiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof replacePieza>>, TError, ReplacePiezaMutationVariables, TContext> => {
  const mutationKey = getReplacePiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replacePieza>>, ReplacePiezaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replacePieza(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplacePiezaMutationResult = NonNullable<Awaited<ReturnType<typeof replacePieza>>>;
export type ReplacePiezaMutationBody = PiezaEscritura;
export type ReplacePiezaMutationError = ErroresValidacion | void;
export type ReplacePiezaMutationVariables = { id: number; data: PiezaEscritura };

/** @summary Reemplaza un/a Pieza existente (todas sus propiedades). */
export const injectReplacePieza = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replacePieza>>,
    TError,
    ReplacePiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof replacePieza>>, TError, ReplacePiezaMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const replacePiezaMutationOptions = getReplacePiezaMutationOptions(http, options);

  return injectMutation(() => replacePiezaMutationOptions);
};
export const deletePieza = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Piezas(${id})`, method: 'DELETE', signal }, options);
};

export const getDeletePiezaMutationKey = () => ['deletePieza'] as const;

export const getDeletePiezaMutationOptions = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deletePieza>>,
      TError,
      DeletePiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof deletePieza>>, TError, DeletePiezaMutationVariables, TContext> => {
  const mutationKey = getDeletePiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deletePieza>>, DeletePiezaMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deletePieza(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeletePiezaMutationResult = NonNullable<Awaited<ReturnType<typeof deletePieza>>>;

export type DeletePiezaMutationError = void | ErroresValidacion | ErrorResponse;
export type DeletePiezaMutationVariables = { id: number };

/** @summary Delete entity from Piezas */
export const injectDeletePieza = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deletePieza>>,
    TError,
    DeletePiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof deletePieza>>, TError, DeletePiezaMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const deletePiezaMutationOptions = getDeletePiezaMutationOptions(http, options);

  return injectMutation(() => deletePiezaMutationOptions);
};
export const updatePieza = (
  id: number,
  piezaEscritura: PiezaEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Piezas(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: piezaEscritura,
      signal,
    },
    options,
  );
};

export const getUpdatePiezaMutationKey = () => ['updatePieza'] as const;

export const getUpdatePiezaMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updatePieza>>,
      TError,
      UpdatePiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof updatePieza>>, TError, UpdatePiezaMutationVariables, TContext> => {
  const mutationKey = getUpdatePiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updatePieza>>, UpdatePiezaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updatePieza(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdatePiezaMutationResult = NonNullable<Awaited<ReturnType<typeof updatePieza>>>;
export type UpdatePiezaMutationBody = PiezaEscritura;
export type UpdatePiezaMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdatePiezaMutationVariables = { id: number; data: PiezaEscritura };

/** @summary Update entity in Piezas */
export const injectUpdatePieza = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updatePieza>>,
    TError,
    UpdatePiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof updatePieza>>, TError, UpdatePiezaMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const updatePiezaMutationOptions = getUpdatePiezaMutationOptions(http, options);

  return injectMutation(() => updatePiezaMutationOptions);
};
export const piezasUpdateRef = (
  id: number,
  navigationProperty: 'UbicacionPieza',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Piezas(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getPiezasUpdateRefMutationKey = () => ['piezasUpdateRef'] as const;

export const getPiezasUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof piezasUpdateRef>>,
      TError,
      PiezasUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof piezasUpdateRef>>,
  TError,
  PiezasUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPiezasUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof piezasUpdateRef>>, PiezasUpdateRefMutationVariables> = (
    props,
  ) => {
    const { id, navigationProperty, data } = props ?? {};

    return piezasUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type PiezasUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof piezasUpdateRef>>>;
export type PiezasUpdateRefMutationBody = ReferenceUpdate;
export type PiezasUpdateRefMutationError = ErroresValidacion | void;
export type PiezasUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'UbicacionPieza';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Pieza. */
export const injectPiezasUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof piezasUpdateRef>>,
    TError,
    PiezasUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof piezasUpdateRef>>,
  TError,
  PiezasUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const piezasUpdateRefMutationOptions = getPiezasUpdateRefMutationOptions(http, options);

  return injectMutation(() => piezasUpdateRefMutationOptions);
};
