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
  GetGrupoModeloParams,
  GrupoModelo,
  GrupoModeloCollectionResponseResponse,
  GrupoModeloEscritura,
  GruposModeloGetMarcaParams,
  ListGrupoModeloParams,
  Marca,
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
export const listGrupoModelo = (
  params?: ListGrupoModeloParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<GrupoModeloCollectionResponseResponse>(
    { url: `/simaveh/GruposModelo`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListGrupoModeloQueryKey = (params?: ListGrupoModeloParams) => {
  return [`/simaveh/GruposModelo`, ...(params ? [params] : [])] as const;
};

export const getListGrupoModeloQueryOptions = <
  TData = Awaited<ReturnType<typeof listGrupoModelo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListGrupoModeloParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listGrupoModelo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListGrupoModeloQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listGrupoModelo>>> = ({ signal }) =>
    listGrupoModelo(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listGrupoModelo>>,
    TError,
    TData
  >;
};

export type ListGrupoModeloQueryResult = NonNullable<Awaited<ReturnType<typeof listGrupoModelo>>>;
export type ListGrupoModeloQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from GruposModelo */
export function injectListGrupoModelo<
  TData = Awaited<ReturnType<typeof listGrupoModelo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListGrupoModeloParams | (() => ListGrupoModeloParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listGrupoModelo>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listGrupoModelo>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListGrupoModeloQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createGrupoModelo = (
  grupoModeloEscritura: GrupoModeloEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<GrupoModelo>(
    {
      url: `/simaveh/GruposModelo`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: grupoModeloEscritura,
      signal,
    },
    options,
  );
};

export const getCreateGrupoModeloMutationKey = () => ['createGrupoModelo'] as const;

export const getCreateGrupoModeloMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createGrupoModelo>>,
      TError,
      CreateGrupoModeloMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createGrupoModelo>>,
  TError,
  CreateGrupoModeloMutationVariables,
  TContext
> => {
  const mutationKey = getCreateGrupoModeloMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createGrupoModelo>>,
    CreateGrupoModeloMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createGrupoModelo(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateGrupoModeloMutationResult = NonNullable<Awaited<ReturnType<typeof createGrupoModelo>>>;
export type CreateGrupoModeloMutationBody = GrupoModeloEscritura;
export type CreateGrupoModeloMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateGrupoModeloMutationVariables = { data: GrupoModeloEscritura };

/** @summary Add new entity to GruposModelo */
export const injectCreateGrupoModelo = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createGrupoModelo>>,
    TError,
    CreateGrupoModeloMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createGrupoModelo>>,
  TError,
  CreateGrupoModeloMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createGrupoModeloMutationOptions = getCreateGrupoModeloMutationOptions(http, options);

  return injectMutation(() => createGrupoModeloMutationOptions);
};
export const getGrupoModelo = (
  id: number,
  params?: GetGrupoModeloParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<GrupoModelo>(
    {
      url: `/simaveh/GruposModelo(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetGrupoModeloQueryKey = (id: number, params?: GetGrupoModeloParams) => {
  return [`/simaveh/GruposModelo(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetGrupoModeloQueryOptions = <
  TData = Awaited<ReturnType<typeof getGrupoModelo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetGrupoModeloParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getGrupoModelo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetGrupoModeloQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getGrupoModelo>>> = ({ signal }) =>
    getGrupoModelo(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getGrupoModelo>>,
    TError,
    TData
  >;
};

export type GetGrupoModeloQueryResult = NonNullable<Awaited<ReturnType<typeof getGrupoModelo>>>;
export type GetGrupoModeloQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from GruposModelo by key */
export function injectGetGrupoModelo<
  TData = Awaited<ReturnType<typeof getGrupoModelo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetGrupoModeloParams | (() => GetGrupoModeloParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getGrupoModelo>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getGrupoModelo>>, TError, TData>>;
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
    return getGetGrupoModeloQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceGrupoModelo = (
  id: number,
  grupoModeloEscritura: GrupoModeloEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/GruposModelo(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: grupoModeloEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceGrupoModeloMutationKey = () => ['replaceGrupoModelo'] as const;

export const getReplaceGrupoModeloMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceGrupoModelo>>,
      TError,
      ReplaceGrupoModeloMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceGrupoModelo>>,
  TError,
  ReplaceGrupoModeloMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceGrupoModeloMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceGrupoModelo>>,
    ReplaceGrupoModeloMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceGrupoModelo(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceGrupoModeloMutationResult = NonNullable<Awaited<ReturnType<typeof replaceGrupoModelo>>>;
export type ReplaceGrupoModeloMutationBody = GrupoModeloEscritura;
export type ReplaceGrupoModeloMutationError = ErroresValidacion | void;
export type ReplaceGrupoModeloMutationVariables = { id: number; data: GrupoModeloEscritura };

/** @summary Reemplaza un/a GrupoModelo existente (todas sus propiedades). */
export const injectReplaceGrupoModelo = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceGrupoModelo>>,
    TError,
    ReplaceGrupoModeloMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceGrupoModelo>>,
  TError,
  ReplaceGrupoModeloMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceGrupoModeloMutationOptions = getReplaceGrupoModeloMutationOptions(http, options);

  return injectMutation(() => replaceGrupoModeloMutationOptions);
};
export const deleteGrupoModelo = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/GruposModelo(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteGrupoModeloMutationKey = () => ['deleteGrupoModelo'] as const;

export const getDeleteGrupoModeloMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteGrupoModelo>>,
      TError,
      DeleteGrupoModeloMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteGrupoModelo>>,
  TError,
  DeleteGrupoModeloMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteGrupoModeloMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteGrupoModelo>>,
    DeleteGrupoModeloMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteGrupoModelo(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteGrupoModeloMutationResult = NonNullable<Awaited<ReturnType<typeof deleteGrupoModelo>>>;

export type DeleteGrupoModeloMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteGrupoModeloMutationVariables = { id: number };

/** @summary Delete entity from GruposModelo */
export const injectDeleteGrupoModelo = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteGrupoModelo>>,
    TError,
    DeleteGrupoModeloMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteGrupoModelo>>,
  TError,
  DeleteGrupoModeloMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteGrupoModeloMutationOptions = getDeleteGrupoModeloMutationOptions(http, options);

  return injectMutation(() => deleteGrupoModeloMutationOptions);
};
export const updateGrupoModelo = (
  id: number,
  grupoModeloEscritura: GrupoModeloEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/GruposModelo(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: grupoModeloEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateGrupoModeloMutationKey = () => ['updateGrupoModelo'] as const;

export const getUpdateGrupoModeloMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateGrupoModelo>>,
      TError,
      UpdateGrupoModeloMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateGrupoModelo>>,
  TError,
  UpdateGrupoModeloMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateGrupoModeloMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateGrupoModelo>>,
    UpdateGrupoModeloMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateGrupoModelo(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateGrupoModeloMutationResult = NonNullable<Awaited<ReturnType<typeof updateGrupoModelo>>>;
export type UpdateGrupoModeloMutationBody = GrupoModeloEscritura;
export type UpdateGrupoModeloMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateGrupoModeloMutationVariables = { id: number; data: GrupoModeloEscritura };

/** @summary Update entity in GruposModelo */
export const injectUpdateGrupoModelo = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateGrupoModelo>>,
    TError,
    UpdateGrupoModeloMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateGrupoModelo>>,
  TError,
  UpdateGrupoModeloMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateGrupoModeloMutationOptions = getUpdateGrupoModeloMutationOptions(http, options);

  return injectMutation(() => updateGrupoModeloMutationOptions);
};
export const gruposModeloGetMarca = (
  id: number,
  params?: GruposModeloGetMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Marca>(
    {
      url: `/simaveh/GruposModelo(${id})/Marca`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGruposModeloGetMarcaQueryKey = (id: number, params?: GruposModeloGetMarcaParams) => {
  return [`/simaveh/GruposModelo(${id})/Marca`, ...(params ? [params] : [])] as const;
};

export const getGruposModeloGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof gruposModeloGetMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GruposModeloGetMarcaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof gruposModeloGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGruposModeloGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof gruposModeloGetMarca>>> = ({ signal }) =>
    gruposModeloGetMarca(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof gruposModeloGetMarca>>,
    TError,
    TData
  >;
};

export type GruposModeloGetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof gruposModeloGetMarca>>>;
export type GruposModeloGetMarcaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Marca from GruposModelo */
export function injectGruposModeloGetMarca<
  TData = Awaited<ReturnType<typeof gruposModeloGetMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GruposModeloGetMarcaParams | (() => GruposModeloGetMarcaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof gruposModeloGetMarca>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof gruposModeloGetMarca>>, TError, TData>>;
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
    return getGruposModeloGetMarcaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const gruposModeloUpdateRef = (
  id: number,
  navigationProperty: 'Marca',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/GruposModelo(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getGruposModeloUpdateRefMutationKey = () => ['gruposModeloUpdateRef'] as const;

export const getGruposModeloUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof gruposModeloUpdateRef>>,
      TError,
      GruposModeloUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof gruposModeloUpdateRef>>,
  TError,
  GruposModeloUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getGruposModeloUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof gruposModeloUpdateRef>>,
    GruposModeloUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return gruposModeloUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type GruposModeloUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof gruposModeloUpdateRef>>>;
export type GruposModeloUpdateRefMutationBody = ReferenceUpdate;
export type GruposModeloUpdateRefMutationError = ErroresValidacion | void;
export type GruposModeloUpdateRefMutationVariables = { id: number; navigationProperty: 'Marca'; data: ReferenceUpdate };

/** @summary Cambia la entidad relacionada de una navegacion simple de GrupoModelo. */
export const injectGruposModeloUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof gruposModeloUpdateRef>>,
    TError,
    GruposModeloUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof gruposModeloUpdateRef>>,
  TError,
  GruposModeloUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const gruposModeloUpdateRefMutationOptions = getGruposModeloUpdateRefMutationOptions(http, options);

  return injectMutation(() => gruposModeloUpdateRefMutationOptions);
};
