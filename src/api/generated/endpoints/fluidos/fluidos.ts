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
  Fluido,
  FluidoCollectionResponseResponse,
  GetFluidoParams,
  ListFluidoParams,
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
export const listFluido = (
  params?: ListFluidoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<FluidoCollectionResponseResponse>(
    { url: `/simaveh/Fluidos`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListFluidoQueryKey = (params?: ListFluidoParams) => {
  return [`/simaveh/Fluidos`, ...(params ? [params] : [])] as const;
};

export const getListFluidoQueryOptions = <
  TData = Awaited<ReturnType<typeof listFluido>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListFluidoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listFluido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListFluidoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listFluido>>> = ({ signal }) =>
    listFluido(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listFluido>>,
    TError,
    TData
  >;
};

export type ListFluidoQueryResult = NonNullable<Awaited<ReturnType<typeof listFluido>>>;
export type ListFluidoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Fluidos */
export function injectListFluido<
  TData = Awaited<ReturnType<typeof listFluido>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListFluidoParams | (() => ListFluidoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listFluido>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listFluido>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListFluidoQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createFluido = (fluido: Fluido, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<Fluido>(
    { url: `/simaveh/Fluidos`, method: 'POST', headers: { 'Content-Type': 'application/json' }, data: fluido, signal },
    options,
  );
};

export const getCreateFluidoMutationKey = () => ['createFluido'] as const;

export const getCreateFluidoMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createFluido>>,
      TError,
      CreateFluidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof createFluido>>, TError, CreateFluidoMutationVariables, TContext> => {
  const mutationKey = getCreateFluidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createFluido>>, CreateFluidoMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createFluido(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateFluidoMutationResult = NonNullable<Awaited<ReturnType<typeof createFluido>>>;
export type CreateFluidoMutationBody = Fluido;
export type CreateFluidoMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateFluidoMutationVariables = { data: Fluido };

/** @summary Add new entity to Fluidos */
export const injectCreateFluido = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createFluido>>,
    TError,
    CreateFluidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof createFluido>>, TError, CreateFluidoMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const createFluidoMutationOptions = getCreateFluidoMutationOptions(http, options);

  return injectMutation(() => createFluidoMutationOptions);
};
export const getFluido = (
  id: number,
  params?: GetFluidoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Fluido>(
    { url: `/simaveh/Fluidos(${id})`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getGetFluidoQueryKey = (id: number, params?: GetFluidoParams) => {
  return [`/simaveh/Fluidos(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetFluidoQueryOptions = <
  TData = Awaited<ReturnType<typeof getFluido>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetFluidoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getFluido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetFluidoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getFluido>>> = ({ signal }) =>
    getFluido(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getFluido>>,
    TError,
    TData
  >;
};

export type GetFluidoQueryResult = NonNullable<Awaited<ReturnType<typeof getFluido>>>;
export type GetFluidoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Fluidos by key */
export function injectGetFluido<
  TData = Awaited<ReturnType<typeof getFluido>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetFluidoParams | (() => GetFluidoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getFluido>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getFluido>>, TError, TData>>;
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
    return getGetFluidoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceFluido = (
  id: number,
  fluido: Fluido,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Fluidos(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: fluido,
      signal,
    },
    options,
  );
};

export const getReplaceFluidoMutationKey = () => ['replaceFluido'] as const;

export const getReplaceFluidoMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceFluido>>,
      TError,
      ReplaceFluidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceFluido>>,
  TError,
  ReplaceFluidoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceFluidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceFluido>>, ReplaceFluidoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceFluido(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceFluidoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceFluido>>>;
export type ReplaceFluidoMutationBody = Fluido;
export type ReplaceFluidoMutationError = ErroresValidacion | void;
export type ReplaceFluidoMutationVariables = { id: number; data: Fluido };

/** @summary Reemplaza un/a Fluido existente (todas sus propiedades). */
export const injectReplaceFluido = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceFluido>>,
    TError,
    ReplaceFluidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceFluido>>,
  TError,
  ReplaceFluidoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceFluidoMutationOptions = getReplaceFluidoMutationOptions(http, options);

  return injectMutation(() => replaceFluidoMutationOptions);
};
export const deleteFluido = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Fluidos(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteFluidoMutationKey = () => ['deleteFluido'] as const;

export const getDeleteFluidoMutationOptions = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteFluido>>,
      TError,
      DeleteFluidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof deleteFluido>>, TError, DeleteFluidoMutationVariables, TContext> => {
  const mutationKey = getDeleteFluidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteFluido>>, DeleteFluidoMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteFluido(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteFluidoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteFluido>>>;

export type DeleteFluidoMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteFluidoMutationVariables = { id: number };

/** @summary Delete entity from Fluidos */
export const injectDeleteFluido = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteFluido>>,
    TError,
    DeleteFluidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof deleteFluido>>, TError, DeleteFluidoMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const deleteFluidoMutationOptions = getDeleteFluidoMutationOptions(http, options);

  return injectMutation(() => deleteFluidoMutationOptions);
};
export const updateFluido = (
  id: number,
  fluido: Fluido,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Fluidos(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: fluido,
      signal,
    },
    options,
  );
};

export const getUpdateFluidoMutationKey = () => ['updateFluido'] as const;

export const getUpdateFluidoMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateFluido>>,
      TError,
      UpdateFluidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof updateFluido>>, TError, UpdateFluidoMutationVariables, TContext> => {
  const mutationKey = getUpdateFluidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateFluido>>, UpdateFluidoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateFluido(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateFluidoMutationResult = NonNullable<Awaited<ReturnType<typeof updateFluido>>>;
export type UpdateFluidoMutationBody = Fluido;
export type UpdateFluidoMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateFluidoMutationVariables = { id: number; data: Fluido };

/** @summary Update entity in Fluidos */
export const injectUpdateFluido = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateFluido>>,
    TError,
    UpdateFluidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof updateFluido>>, TError, UpdateFluidoMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const updateFluidoMutationOptions = getUpdateFluidoMutationOptions(http, options);

  return injectMutation(() => updateFluidoMutationOptions);
};
