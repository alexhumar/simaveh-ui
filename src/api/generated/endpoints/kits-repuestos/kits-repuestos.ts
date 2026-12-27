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
  GetKitParams,
  Kit,
  KitCollectionResponseResponse,
  KitEscritura,
  KitsRepuestosGetMarcaParams,
  KitsRepuestosListRepuestosParams,
  ListKitParams,
  Marca,
  ReferenceCreate,
  ReferenceUpdate,
  RepuestoCollectionResponseResponse,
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
export const listKit = (params?: ListKitParams, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<KitCollectionResponseResponse>(
    { url: `/simaveh/KitsRepuestos`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListKitQueryKey = (params?: ListKitParams) => {
  return [`/simaveh/KitsRepuestos`, ...(params ? [params] : [])] as const;
};

export const getListKitQueryOptions = <
  TData = Awaited<ReturnType<typeof listKit>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListKitParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listKit>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListKitQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listKit>>> = ({ signal }) => listKit(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listKit>>,
    TError,
    TData
  >;
};

export type ListKitQueryResult = NonNullable<Awaited<ReturnType<typeof listKit>>>;
export type ListKitQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from KitsRepuestos */
export function injectListKit<
  TData = Awaited<ReturnType<typeof listKit>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListKitParams | (() => ListKitParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listKit>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listKit>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListKitQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createKit = (
  kitEscritura: KitEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Kit>(
    {
      url: `/simaveh/KitsRepuestos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: kitEscritura,
      signal,
    },
    options,
  );
};

export const getCreateKitMutationKey = () => ['createKit'] as const;

export const getCreateKitMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createKit>>,
      TError,
      CreateKitMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof createKit>>, TError, CreateKitMutationVariables, TContext> => {
  const mutationKey = getCreateKitMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createKit>>, CreateKitMutationVariables> = (props) => {
    const { data } = props ?? {};

    return createKit(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateKitMutationResult = NonNullable<Awaited<ReturnType<typeof createKit>>>;
export type CreateKitMutationBody = KitEscritura;
export type CreateKitMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateKitMutationVariables = { data: KitEscritura };

/** @summary Add new entity to KitsRepuestos */
export const injectCreateKit = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<Awaited<ReturnType<typeof createKit>>, TError, CreateKitMutationVariables, TContext>;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof createKit>>, TError, CreateKitMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const createKitMutationOptions = getCreateKitMutationOptions(http, options);

  return injectMutation(() => createKitMutationOptions);
};
export const getKit = (
  id: number,
  params?: GetKitParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Kit>(
    {
      url: `/simaveh/KitsRepuestos(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetKitQueryKey = (id: number, params?: GetKitParams) => {
  return [`/simaveh/KitsRepuestos(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetKitQueryOptions = <
  TData = Awaited<ReturnType<typeof getKit>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetKitParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getKit>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetKitQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getKit>>> = ({ signal }) => getKit(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getKit>>,
    TError,
    TData
  >;
};

export type GetKitQueryResult = NonNullable<Awaited<ReturnType<typeof getKit>>>;
export type GetKitQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from KitsRepuestos by key */
export function injectGetKit<
  TData = Awaited<ReturnType<typeof getKit>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetKitParams | (() => GetKitParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getKit>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getKit>>, TError, TData>>;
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
    return getGetKitQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceKit = (
  id: number,
  kitEscritura: KitEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/KitsRepuestos(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: kitEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceKitMutationKey = () => ['replaceKit'] as const;

export const getReplaceKitMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceKit>>,
      TError,
      ReplaceKitMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof replaceKit>>, TError, ReplaceKitMutationVariables, TContext> => {
  const mutationKey = getReplaceKitMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceKit>>, ReplaceKitMutationVariables> = (props) => {
    const { id, data } = props ?? {};

    return replaceKit(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceKitMutationResult = NonNullable<Awaited<ReturnType<typeof replaceKit>>>;
export type ReplaceKitMutationBody = KitEscritura;
export type ReplaceKitMutationError = ErroresValidacion | void;
export type ReplaceKitMutationVariables = { id: number; data: KitEscritura };

/** @summary Reemplaza un/a Kit existente (todas sus propiedades). */
export const injectReplaceKit = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceKit>>,
    TError,
    ReplaceKitMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof replaceKit>>, TError, ReplaceKitMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const replaceKitMutationOptions = getReplaceKitMutationOptions(http, options);

  return injectMutation(() => replaceKitMutationOptions);
};
export const deleteKit = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/KitsRepuestos(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteKitMutationKey = () => ['deleteKit'] as const;

export const getDeleteKitMutationOptions = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteKit>>,
      TError,
      DeleteKitMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof deleteKit>>, TError, DeleteKitMutationVariables, TContext> => {
  const mutationKey = getDeleteKitMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteKit>>, DeleteKitMutationVariables> = (props) => {
    const { id } = props ?? {};

    return deleteKit(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteKitMutationResult = NonNullable<Awaited<ReturnType<typeof deleteKit>>>;

export type DeleteKitMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteKitMutationVariables = { id: number };

/** @summary Delete entity from KitsRepuestos */
export const injectDeleteKit = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<Awaited<ReturnType<typeof deleteKit>>, TError, DeleteKitMutationVariables, TContext>;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof deleteKit>>, TError, DeleteKitMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const deleteKitMutationOptions = getDeleteKitMutationOptions(http, options);

  return injectMutation(() => deleteKitMutationOptions);
};
export const updateKit = (
  id: number,
  kitEscritura: KitEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/KitsRepuestos(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: kitEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateKitMutationKey = () => ['updateKit'] as const;

export const getUpdateKitMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateKit>>,
      TError,
      UpdateKitMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof updateKit>>, TError, UpdateKitMutationVariables, TContext> => {
  const mutationKey = getUpdateKitMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateKit>>, UpdateKitMutationVariables> = (props) => {
    const { id, data } = props ?? {};

    return updateKit(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateKitMutationResult = NonNullable<Awaited<ReturnType<typeof updateKit>>>;
export type UpdateKitMutationBody = KitEscritura;
export type UpdateKitMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateKitMutationVariables = { id: number; data: KitEscritura };

/** @summary Update entity in KitsRepuestos */
export const injectUpdateKit = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<Awaited<ReturnType<typeof updateKit>>, TError, UpdateKitMutationVariables, TContext>;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof updateKit>>, TError, UpdateKitMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const updateKitMutationOptions = getUpdateKitMutationOptions(http, options);

  return injectMutation(() => updateKitMutationOptions);
};
export const kitsRepuestosGetMarca = (
  id: number,
  params?: KitsRepuestosGetMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Marca>(
    {
      url: `/simaveh/KitsRepuestos(${id})/Marca`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getKitsRepuestosGetMarcaQueryKey = (id: number, params?: KitsRepuestosGetMarcaParams) => {
  return [`/simaveh/KitsRepuestos(${id})/Marca`, ...(params ? [params] : [])] as const;
};

export const getKitsRepuestosGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof kitsRepuestosGetMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: KitsRepuestosGetMarcaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getKitsRepuestosGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>> = ({ signal }) =>
    kitsRepuestosGetMarca(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof kitsRepuestosGetMarca>>,
    TError,
    TData
  >;
};

export type KitsRepuestosGetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>>;
export type KitsRepuestosGetMarcaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Marca from KitsRepuestos */
export function injectKitsRepuestosGetMarca<
  TData = Awaited<ReturnType<typeof kitsRepuestosGetMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: KitsRepuestosGetMarcaParams | (() => KitsRepuestosGetMarcaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>, TError, TData>>;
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
    return getKitsRepuestosGetMarcaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const kitsRepuestosListRepuestos = (
  id: number,
  params?: KitsRepuestosListRepuestosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<RepuestoCollectionResponseResponse>(
    {
      url: `/simaveh/KitsRepuestos(${id})/Repuestos`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getKitsRepuestosListRepuestosQueryKey = (id: number, params?: KitsRepuestosListRepuestosParams) => {
  return [`/simaveh/KitsRepuestos(${id})/Repuestos`, ...(params ? [params] : [])] as const;
};

export const getKitsRepuestosListRepuestosQueryOptions = <
  TData = Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: KitsRepuestosListRepuestosParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getKitsRepuestosListRepuestosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>> = ({ signal }) =>
    kitsRepuestosListRepuestos(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>,
    TError,
    TData
  >;
};

export type KitsRepuestosListRepuestosQueryResult = NonNullable<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>>;
export type KitsRepuestosListRepuestosQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Repuestos from KitsRepuestos */
export function injectKitsRepuestosListRepuestos<
  TData = Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: KitsRepuestosListRepuestosParams | (() => KitsRepuestosListRepuestosParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>, TError, TData>>;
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
    return getKitsRepuestosListRepuestosQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const kitsRepuestosDeleteRef = (
  id: number,
  navigationProperty: 'Repuestos',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/KitsRepuestos(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getKitsRepuestosDeleteRefMutationKey = () => ['kitsRepuestosDeleteRef'] as const;

export const getKitsRepuestosDeleteRefMutationOptions = <TError = void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>,
      TError,
      KitsRepuestosDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>,
  TError,
  KitsRepuestosDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getKitsRepuestosDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>,
    KitsRepuestosDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return kitsRepuestosDeleteRef(id, navigationProperty, idRelacionado, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type KitsRepuestosDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>>;

export type KitsRepuestosDeleteRefMutationError = void;
export type KitsRepuestosDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'Repuestos';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de Kit. */
export const injectKitsRepuestosDeleteRef = <TError = void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>,
    TError,
    KitsRepuestosDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>,
  TError,
  KitsRepuestosDeleteRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const kitsRepuestosDeleteRefMutationOptions = getKitsRepuestosDeleteRefMutationOptions(http, options);

  return injectMutation(() => kitsRepuestosDeleteRefMutationOptions);
};
export const kitsRepuestosUpdateRef = (
  id: number,
  navigationProperty: 'Marca',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/KitsRepuestos(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getKitsRepuestosUpdateRefMutationKey = () => ['kitsRepuestosUpdateRef'] as const;

export const getKitsRepuestosUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>,
      TError,
      KitsRepuestosUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>,
  TError,
  KitsRepuestosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getKitsRepuestosUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>,
    KitsRepuestosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return kitsRepuestosUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type KitsRepuestosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>>;
export type KitsRepuestosUpdateRefMutationBody = ReferenceUpdate;
export type KitsRepuestosUpdateRefMutationError = ErroresValidacion | void;
export type KitsRepuestosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Marca';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Kit. */
export const injectKitsRepuestosUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>,
    TError,
    KitsRepuestosUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>,
  TError,
  KitsRepuestosUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const kitsRepuestosUpdateRefMutationOptions = getKitsRepuestosUpdateRefMutationOptions(http, options);

  return injectMutation(() => kitsRepuestosUpdateRefMutationOptions);
};
export const kitsRepuestosCreateRef = (
  id: number,
  navigationProperty: 'Repuestos',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/KitsRepuestos(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getKitsRepuestosCreateRefMutationKey = () => ['kitsRepuestosCreateRef'] as const;

export const getKitsRepuestosCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof kitsRepuestosCreateRef>>,
      TError,
      KitsRepuestosCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof kitsRepuestosCreateRef>>,
  TError,
  KitsRepuestosCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getKitsRepuestosCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof kitsRepuestosCreateRef>>,
    KitsRepuestosCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return kitsRepuestosCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type KitsRepuestosCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof kitsRepuestosCreateRef>>>;
export type KitsRepuestosCreateRefMutationBody = ReferenceCreate;
export type KitsRepuestosCreateRefMutationError = ErroresValidacion | void;
export type KitsRepuestosCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Repuestos';
  data: ReferenceCreate;
};

/** @summary Agrega una entidad existente a una coleccion de Kit. */
export const injectKitsRepuestosCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof kitsRepuestosCreateRef>>,
    TError,
    KitsRepuestosCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof kitsRepuestosCreateRef>>,
  TError,
  KitsRepuestosCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const kitsRepuestosCreateRefMutationOptions = getKitsRepuestosCreateRefMutationOptions(http, options);

  return injectMutation(() => kitsRepuestosCreateRefMutationOptions);
};
