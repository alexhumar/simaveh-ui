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
  EquipamientoAirbags,
  EquipamientoAirbagsCollectionResponseResponse,
  ErrorResponse,
  ErroresValidacion,
  GetEquipamientoAirbagsParams,
  ListEquipamientoAirbagsParams,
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
export const listEquipamientoAirbags = (
  params?: ListEquipamientoAirbagsParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EquipamientoAirbagsCollectionResponseResponse>(
    {
      url: `/simaveh/EquipamientosAirbags`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getListEquipamientoAirbagsQueryKey = (params?: ListEquipamientoAirbagsParams) => {
  return [`/simaveh/EquipamientosAirbags`, ...(params ? [params] : [])] as const;
};

export const getListEquipamientoAirbagsQueryOptions = <
  TData = Awaited<ReturnType<typeof listEquipamientoAirbags>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListEquipamientoAirbagsParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listEquipamientoAirbags>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListEquipamientoAirbagsQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listEquipamientoAirbags>>> = ({ signal }) =>
    listEquipamientoAirbags(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listEquipamientoAirbags>>,
    TError,
    TData
  >;
};

export type ListEquipamientoAirbagsQueryResult = NonNullable<Awaited<ReturnType<typeof listEquipamientoAirbags>>>;
export type ListEquipamientoAirbagsQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from EquipamientosAirbags */
export function injectListEquipamientoAirbags<
  TData = Awaited<ReturnType<typeof listEquipamientoAirbags>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListEquipamientoAirbagsParams | (() => ListEquipamientoAirbagsParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listEquipamientoAirbags>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listEquipamientoAirbags>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListEquipamientoAirbagsQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createEquipamientoAirbags = (
  equipamientoAirbags: EquipamientoAirbags,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EquipamientoAirbags>(
    {
      url: `/simaveh/EquipamientosAirbags`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: equipamientoAirbags,
      signal,
    },
    options,
  );
};

export const getCreateEquipamientoAirbagsMutationKey = () => ['createEquipamientoAirbags'] as const;

export const getCreateEquipamientoAirbagsMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createEquipamientoAirbags>>,
      TError,
      CreateEquipamientoAirbagsMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createEquipamientoAirbags>>,
  TError,
  CreateEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const mutationKey = getCreateEquipamientoAirbagsMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createEquipamientoAirbags>>,
    CreateEquipamientoAirbagsMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createEquipamientoAirbags(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateEquipamientoAirbagsMutationResult = NonNullable<
  Awaited<ReturnType<typeof createEquipamientoAirbags>>
>;
export type CreateEquipamientoAirbagsMutationBody = EquipamientoAirbags;
export type CreateEquipamientoAirbagsMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateEquipamientoAirbagsMutationVariables = { data: EquipamientoAirbags };

/** @summary Add new entity to EquipamientosAirbags */
export const injectCreateEquipamientoAirbags = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createEquipamientoAirbags>>,
    TError,
    CreateEquipamientoAirbagsMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createEquipamientoAirbags>>,
  TError,
  CreateEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createEquipamientoAirbagsMutationOptions = getCreateEquipamientoAirbagsMutationOptions(http, options);

  return injectMutation(() => createEquipamientoAirbagsMutationOptions);
};
export const getEquipamientoAirbags = (
  id: string,
  params?: GetEquipamientoAirbagsParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EquipamientoAirbags>(
    {
      url: `/simaveh/EquipamientosAirbags('${id}')`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetEquipamientoAirbagsQueryKey = (id: string, params?: GetEquipamientoAirbagsParams) => {
  return [`/simaveh/EquipamientosAirbags('${id}')`, ...(params ? [params] : [])] as const;
};

export const getGetEquipamientoAirbagsQueryOptions = <
  TData = Awaited<ReturnType<typeof getEquipamientoAirbags>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: string,
  params?: GetEquipamientoAirbagsParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getEquipamientoAirbags>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetEquipamientoAirbagsQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getEquipamientoAirbags>>> = ({ signal }) =>
    getEquipamientoAirbags(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getEquipamientoAirbags>>,
    TError,
    TData
  >;
};

export type GetEquipamientoAirbagsQueryResult = NonNullable<Awaited<ReturnType<typeof getEquipamientoAirbags>>>;
export type GetEquipamientoAirbagsQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from EquipamientosAirbags by key */
export function injectGetEquipamientoAirbags<
  TData = Awaited<ReturnType<typeof getEquipamientoAirbags>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: string | (() => string),
  params?: GetEquipamientoAirbagsParams | (() => GetEquipamientoAirbagsParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getEquipamientoAirbags>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getEquipamientoAirbags>>, TError, TData>>;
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
    return getGetEquipamientoAirbagsQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceEquipamientoAirbags = (
  id: string,
  equipamientoAirbags: EquipamientoAirbags,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/EquipamientosAirbags('${id}')`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: equipamientoAirbags,
      signal,
    },
    options,
  );
};

export const getReplaceEquipamientoAirbagsMutationKey = () => ['replaceEquipamientoAirbags'] as const;

export const getReplaceEquipamientoAirbagsMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceEquipamientoAirbags>>,
      TError,
      ReplaceEquipamientoAirbagsMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceEquipamientoAirbags>>,
  TError,
  ReplaceEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceEquipamientoAirbagsMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceEquipamientoAirbags>>,
    ReplaceEquipamientoAirbagsMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceEquipamientoAirbags(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceEquipamientoAirbagsMutationResult = NonNullable<
  Awaited<ReturnType<typeof replaceEquipamientoAirbags>>
>;
export type ReplaceEquipamientoAirbagsMutationBody = EquipamientoAirbags;
export type ReplaceEquipamientoAirbagsMutationError = ErroresValidacion | void;
export type ReplaceEquipamientoAirbagsMutationVariables = { id: string; data: EquipamientoAirbags };

/** @summary Reemplaza un/a EquipamientoAirbags existente (todas sus propiedades). */
export const injectReplaceEquipamientoAirbags = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceEquipamientoAirbags>>,
    TError,
    ReplaceEquipamientoAirbagsMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceEquipamientoAirbags>>,
  TError,
  ReplaceEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceEquipamientoAirbagsMutationOptions = getReplaceEquipamientoAirbagsMutationOptions(http, options);

  return injectMutation(() => replaceEquipamientoAirbagsMutationOptions);
};
export const deleteEquipamientoAirbags = (
  id: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/EquipamientosAirbags('${id}')`, method: 'DELETE', signal }, options);
};

export const getDeleteEquipamientoAirbagsMutationKey = () => ['deleteEquipamientoAirbags'] as const;

export const getDeleteEquipamientoAirbagsMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteEquipamientoAirbags>>,
      TError,
      DeleteEquipamientoAirbagsMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteEquipamientoAirbags>>,
  TError,
  DeleteEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteEquipamientoAirbagsMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteEquipamientoAirbags>>,
    DeleteEquipamientoAirbagsMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteEquipamientoAirbags(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteEquipamientoAirbagsMutationResult = NonNullable<
  Awaited<ReturnType<typeof deleteEquipamientoAirbags>>
>;

export type DeleteEquipamientoAirbagsMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteEquipamientoAirbagsMutationVariables = { id: string };

/** @summary Delete entity from EquipamientosAirbags */
export const injectDeleteEquipamientoAirbags = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteEquipamientoAirbags>>,
    TError,
    DeleteEquipamientoAirbagsMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteEquipamientoAirbags>>,
  TError,
  DeleteEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteEquipamientoAirbagsMutationOptions = getDeleteEquipamientoAirbagsMutationOptions(http, options);

  return injectMutation(() => deleteEquipamientoAirbagsMutationOptions);
};
export const updateEquipamientoAirbags = (
  id: string,
  equipamientoAirbags: EquipamientoAirbags,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/EquipamientosAirbags('${id}')`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: equipamientoAirbags,
      signal,
    },
    options,
  );
};

export const getUpdateEquipamientoAirbagsMutationKey = () => ['updateEquipamientoAirbags'] as const;

export const getUpdateEquipamientoAirbagsMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateEquipamientoAirbags>>,
      TError,
      UpdateEquipamientoAirbagsMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateEquipamientoAirbags>>,
  TError,
  UpdateEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateEquipamientoAirbagsMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateEquipamientoAirbags>>,
    UpdateEquipamientoAirbagsMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateEquipamientoAirbags(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateEquipamientoAirbagsMutationResult = NonNullable<
  Awaited<ReturnType<typeof updateEquipamientoAirbags>>
>;
export type UpdateEquipamientoAirbagsMutationBody = EquipamientoAirbags;
export type UpdateEquipamientoAirbagsMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateEquipamientoAirbagsMutationVariables = { id: string; data: EquipamientoAirbags };

/** @summary Update entity in EquipamientosAirbags */
export const injectUpdateEquipamientoAirbags = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateEquipamientoAirbags>>,
    TError,
    UpdateEquipamientoAirbagsMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateEquipamientoAirbags>>,
  TError,
  UpdateEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateEquipamientoAirbagsMutationOptions = getUpdateEquipamientoAirbagsMutationOptions(http, options);

  return injectMutation(() => updateEquipamientoAirbagsMutationOptions);
};
