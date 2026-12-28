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
  EntidadReparadoraCollectionResponseResponse,
  ErrorResponse,
  ErroresValidacion,
  GetReparadorParams,
  ListReparadorParams,
  ReferenceCreate,
  ReferenceUpdate,
  Reparador,
  ReparadorCollectionResponseResponse,
  ReparadorEscritura,
  ReparadoresGetTipoDocumentoParams,
  ReparadoresListEntidadesReparadorasParams,
  ReparadoresListTelefonosParams,
  TelefonoCollectionResponseResponse,
  TipoDocumento,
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
export const listReparador = (
  params?: ListReparadorParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ReparadorCollectionResponseResponse>(
    { url: `/simaveh/Reparadores`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListReparadorQueryKey = (params?: ListReparadorParams) => {
  return [`/simaveh/Reparadores`, ...(params ? [params] : [])] as const;
};

export const getListReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof listReparador>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListReparadorParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListReparadorQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listReparador>>> = ({ signal }) =>
    listReparador(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listReparador>>,
    TError,
    TData
  >;
};

export type ListReparadorQueryResult = NonNullable<Awaited<ReturnType<typeof listReparador>>>;
export type ListReparadorQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Reparadores */
export function injectListReparador<
  TData = Awaited<ReturnType<typeof listReparador>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListReparadorParams | (() => ListReparadorParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listReparador>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listReparador>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListReparadorQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createReparador = (
  reparadorEscritura: ReparadorEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Reparador>(
    {
      url: `/simaveh/Reparadores`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: reparadorEscritura,
      signal,
    },
    options,
  );
};

export const getCreateReparadorMutationKey = () => ['createReparador'] as const;

export const getCreateReparadorMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createReparador>>,
      TError,
      CreateReparadorMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createReparador>>,
  TError,
  CreateReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getCreateReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createReparador>>, CreateReparadorMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createReparador(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof createReparador>>>;
export type CreateReparadorMutationBody = ReparadorEscritura;
export type CreateReparadorMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateReparadorMutationVariables = { data: ReparadorEscritura };

/** @summary Add new entity to Reparadores */
export const injectCreateReparador = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createReparador>>,
    TError,
    CreateReparadorMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createReparador>>,
  TError,
  CreateReparadorMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createReparadorMutationOptions = getCreateReparadorMutationOptions(http, options);

  return injectMutation(() => createReparadorMutationOptions);
};
export const getReparador = (
  id: number,
  params?: GetReparadorParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Reparador>(
    {
      url: `/simaveh/Reparadores(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetReparadorQueryKey = (id: number, params?: GetReparadorParams) => {
  return [`/simaveh/Reparadores(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof getReparador>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetReparadorParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetReparadorQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getReparador>>> = ({ signal }) =>
    getReparador(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getReparador>>,
    TError,
    TData
  >;
};

export type GetReparadorQueryResult = NonNullable<Awaited<ReturnType<typeof getReparador>>>;
export type GetReparadorQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Reparadores by key */
export function injectGetReparador<
  TData = Awaited<ReturnType<typeof getReparador>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetReparadorParams | (() => GetReparadorParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getReparador>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getReparador>>, TError, TData>>;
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
    return getGetReparadorQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceReparador = (
  id: number,
  reparadorEscritura: ReparadorEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Reparadores(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: reparadorEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceReparadorMutationKey = () => ['replaceReparador'] as const;

export const getReplaceReparadorMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceReparador>>,
      TError,
      ReplaceReparadorMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceReparador>>,
  TError,
  ReplaceReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceReparador>>,
    ReplaceReparadorMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceReparador(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof replaceReparador>>>;
export type ReplaceReparadorMutationBody = ReparadorEscritura;
export type ReplaceReparadorMutationError = ErroresValidacion | void;
export type ReplaceReparadorMutationVariables = { id: number; data: ReparadorEscritura };

/** @summary Reemplaza un/a Reparador existente (todas sus propiedades). */
export const injectReplaceReparador = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceReparador>>,
    TError,
    ReplaceReparadorMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceReparador>>,
  TError,
  ReplaceReparadorMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceReparadorMutationOptions = getReplaceReparadorMutationOptions(http, options);

  return injectMutation(() => replaceReparadorMutationOptions);
};
export const deleteReparador = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Reparadores(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteReparadorMutationKey = () => ['deleteReparador'] as const;

export const getDeleteReparadorMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteReparador>>,
      TError,
      DeleteReparadorMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteReparador>>,
  TError,
  DeleteReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteReparador>>, DeleteReparadorMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteReparador(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof deleteReparador>>>;

export type DeleteReparadorMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteReparadorMutationVariables = { id: number };

/** @summary Delete entity from Reparadores */
export const injectDeleteReparador = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteReparador>>,
    TError,
    DeleteReparadorMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteReparador>>,
  TError,
  DeleteReparadorMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteReparadorMutationOptions = getDeleteReparadorMutationOptions(http, options);

  return injectMutation(() => deleteReparadorMutationOptions);
};
export const updateReparador = (
  id: number,
  reparadorEscritura: ReparadorEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Reparadores(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: reparadorEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateReparadorMutationKey = () => ['updateReparador'] as const;

export const getUpdateReparadorMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateReparador>>,
      TError,
      UpdateReparadorMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateReparador>>,
  TError,
  UpdateReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateReparador>>, UpdateReparadorMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateReparador(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof updateReparador>>>;
export type UpdateReparadorMutationBody = ReparadorEscritura;
export type UpdateReparadorMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateReparadorMutationVariables = { id: number; data: ReparadorEscritura };

/** @summary Update entity in Reparadores */
export const injectUpdateReparador = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateReparador>>,
    TError,
    UpdateReparadorMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateReparador>>,
  TError,
  UpdateReparadorMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateReparadorMutationOptions = getUpdateReparadorMutationOptions(http, options);

  return injectMutation(() => updateReparadorMutationOptions);
};
export const reparadoresListEntidadesReparadoras = (
  id: number,
  params?: ReparadoresListEntidadesReparadorasParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EntidadReparadoraCollectionResponseResponse>(
    {
      url: `/simaveh/Reparadores(${id})/EntidadesReparadoras`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getReparadoresListEntidadesReparadorasQueryKey = (
  id: number,
  params?: ReparadoresListEntidadesReparadorasParams,
) => {
  return [`/simaveh/Reparadores(${id})/EntidadesReparadoras`, ...(params ? [params] : [])] as const;
};

export const getReparadoresListEntidadesReparadorasQueryOptions = <
  TData = Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ReparadoresListEntidadesReparadorasParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getReparadoresListEntidadesReparadorasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>> = ({ signal }) =>
    reparadoresListEntidadesReparadoras(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>,
    TError,
    TData
  >;
};

export type ReparadoresListEntidadesReparadorasQueryResult = NonNullable<
  Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>
>;
export type ReparadoresListEntidadesReparadorasQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get EntidadesReparadoras from Reparadores */
export function injectReparadoresListEntidadesReparadoras<
  TData = Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: ReparadoresListEntidadesReparadorasParams | (() => ReparadoresListEntidadesReparadorasParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>, TError, TData>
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
    return getReparadoresListEntidadesReparadorasQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const reparadoresListTelefonos = (
  id: number,
  params?: ReparadoresListTelefonosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TelefonoCollectionResponseResponse>(
    {
      url: `/simaveh/Reparadores(${id})/Telefonos`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getReparadoresListTelefonosQueryKey = (id: number, params?: ReparadoresListTelefonosParams) => {
  return [`/simaveh/Reparadores(${id})/Telefonos`, ...(params ? [params] : [])] as const;
};

export const getReparadoresListTelefonosQueryOptions = <
  TData = Awaited<ReturnType<typeof reparadoresListTelefonos>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ReparadoresListTelefonosParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof reparadoresListTelefonos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getReparadoresListTelefonosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof reparadoresListTelefonos>>> = ({ signal }) =>
    reparadoresListTelefonos(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof reparadoresListTelefonos>>,
    TError,
    TData
  >;
};

export type ReparadoresListTelefonosQueryResult = NonNullable<Awaited<ReturnType<typeof reparadoresListTelefonos>>>;
export type ReparadoresListTelefonosQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Telefonos from Reparadores */
export function injectReparadoresListTelefonos<
  TData = Awaited<ReturnType<typeof reparadoresListTelefonos>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: ReparadoresListTelefonosParams | (() => ReparadoresListTelefonosParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof reparadoresListTelefonos>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof reparadoresListTelefonos>>, TError, TData>>;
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
    return getReparadoresListTelefonosQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const reparadoresGetTipoDocumento = (
  id: number,
  params?: ReparadoresGetTipoDocumentoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoDocumento>(
    {
      url: `/simaveh/Reparadores(${id})/TipoDocumento`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getReparadoresGetTipoDocumentoQueryKey = (id: number, params?: ReparadoresGetTipoDocumentoParams) => {
  return [`/simaveh/Reparadores(${id})/TipoDocumento`, ...(params ? [params] : [])] as const;
};

export const getReparadoresGetTipoDocumentoQueryOptions = <
  TData = Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ReparadoresGetTipoDocumentoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getReparadoresGetTipoDocumentoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>> = ({ signal }) =>
    reparadoresGetTipoDocumento(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>,
    TError,
    TData
  >;
};

export type ReparadoresGetTipoDocumentoQueryResult = NonNullable<
  Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>
>;
export type ReparadoresGetTipoDocumentoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get TipoDocumento from Reparadores */
export function injectReparadoresGetTipoDocumento<
  TData = Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: ReparadoresGetTipoDocumentoParams | (() => ReparadoresGetTipoDocumentoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>, TError, TData>>;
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
    return getReparadoresGetTipoDocumentoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const reparadoresDeleteRef = (
  id: number,
  navigationProperty: 'EntidadesReparadoras' | 'Telefonos',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/Reparadores(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getReparadoresDeleteRefMutationKey = () => ['reparadoresDeleteRef'] as const;

export const getReparadoresDeleteRefMutationOptions = <TError = void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof reparadoresDeleteRef>>,
      TError,
      ReparadoresDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof reparadoresDeleteRef>>,
  TError,
  ReparadoresDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getReparadoresDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof reparadoresDeleteRef>>,
    ReparadoresDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return reparadoresDeleteRef(id, navigationProperty, idRelacionado, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReparadoresDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof reparadoresDeleteRef>>>;

export type ReparadoresDeleteRefMutationError = void;
export type ReparadoresDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'EntidadesReparadoras' | 'Telefonos';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de Reparador. */
export const injectReparadoresDeleteRef = <TError = void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof reparadoresDeleteRef>>,
    TError,
    ReparadoresDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof reparadoresDeleteRef>>,
  TError,
  ReparadoresDeleteRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const reparadoresDeleteRefMutationOptions = getReparadoresDeleteRefMutationOptions(http, options);

  return injectMutation(() => reparadoresDeleteRefMutationOptions);
};
export const reparadoresUpdateRef = (
  id: number,
  navigationProperty: 'TipoDocumento',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Reparadores(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getReparadoresUpdateRefMutationKey = () => ['reparadoresUpdateRef'] as const;

export const getReparadoresUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof reparadoresUpdateRef>>,
      TError,
      ReparadoresUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof reparadoresUpdateRef>>,
  TError,
  ReparadoresUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getReparadoresUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof reparadoresUpdateRef>>,
    ReparadoresUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return reparadoresUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReparadoresUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof reparadoresUpdateRef>>>;
export type ReparadoresUpdateRefMutationBody = ReferenceUpdate;
export type ReparadoresUpdateRefMutationError = ErroresValidacion | void;
export type ReparadoresUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'TipoDocumento';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Reparador. */
export const injectReparadoresUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof reparadoresUpdateRef>>,
    TError,
    ReparadoresUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof reparadoresUpdateRef>>,
  TError,
  ReparadoresUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const reparadoresUpdateRefMutationOptions = getReparadoresUpdateRefMutationOptions(http, options);

  return injectMutation(() => reparadoresUpdateRefMutationOptions);
};
export const reparadoresCreateRef = (
  id: number,
  navigationProperty: 'EntidadesReparadoras' | 'Telefonos',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Reparadores(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getReparadoresCreateRefMutationKey = () => ['reparadoresCreateRef'] as const;

export const getReparadoresCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof reparadoresCreateRef>>,
      TError,
      ReparadoresCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof reparadoresCreateRef>>,
  TError,
  ReparadoresCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getReparadoresCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof reparadoresCreateRef>>,
    ReparadoresCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return reparadoresCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReparadoresCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof reparadoresCreateRef>>>;
export type ReparadoresCreateRefMutationBody = ReferenceCreate;
export type ReparadoresCreateRefMutationError = ErroresValidacion | void;
export type ReparadoresCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'EntidadesReparadoras' | 'Telefonos';
  data: ReferenceCreate;
};

/** @summary Agrega una entidad existente a una coleccion de Reparador. */
export const injectReparadoresCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof reparadoresCreateRef>>,
    TError,
    ReparadoresCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof reparadoresCreateRef>>,
  TError,
  ReparadoresCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const reparadoresCreateRefMutationOptions = getReparadoresCreateRefMutationOptions(http, options);

  return injectMutation(() => reparadoresCreateRefMutationOptions);
};
