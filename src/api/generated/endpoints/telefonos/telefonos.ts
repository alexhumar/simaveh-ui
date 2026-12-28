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
  GetTelefonoParams,
  ListTelefonoParams,
  Persona,
  ReferenceUpdate,
  Telefono,
  TelefonoCollectionResponseResponse,
  TelefonoEscritura,
  TelefonosGetPersonaParams,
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
export const listTelefono = (
  params?: ListTelefonoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TelefonoCollectionResponseResponse>(
    { url: `/simaveh/Telefonos`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListTelefonoQueryKey = (params?: ListTelefonoParams) => {
  return [`/simaveh/Telefonos`, ...(params ? [params] : [])] as const;
};

export const getListTelefonoQueryOptions = <
  TData = Awaited<ReturnType<typeof listTelefono>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListTelefonoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListTelefonoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTelefono>>> = ({ signal }) =>
    listTelefono(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listTelefono>>,
    TError,
    TData
  >;
};

export type ListTelefonoQueryResult = NonNullable<Awaited<ReturnType<typeof listTelefono>>>;
export type ListTelefonoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Telefonos */
export function injectListTelefono<
  TData = Awaited<ReturnType<typeof listTelefono>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListTelefonoParams | (() => ListTelefonoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTelefono>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listTelefono>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListTelefonoQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createTelefono = (
  telefonoEscritura: TelefonoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Telefono>(
    {
      url: `/simaveh/Telefonos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: telefonoEscritura,
      signal,
    },
    options,
  );
};

export const getCreateTelefonoMutationKey = () => ['createTelefono'] as const;

export const getCreateTelefonoMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createTelefono>>,
      TError,
      CreateTelefonoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createTelefono>>,
  TError,
  CreateTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createTelefono>>, CreateTelefonoMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createTelefono(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof createTelefono>>>;
export type CreateTelefonoMutationBody = TelefonoEscritura;
export type CreateTelefonoMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateTelefonoMutationVariables = { data: TelefonoEscritura };

/** @summary Add new entity to Telefonos */
export const injectCreateTelefono = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createTelefono>>,
    TError,
    CreateTelefonoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createTelefono>>,
  TError,
  CreateTelefonoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createTelefonoMutationOptions = getCreateTelefonoMutationOptions(http, options);

  return injectMutation(() => createTelefonoMutationOptions);
};
export const getTelefono = (
  id: number,
  params?: GetTelefonoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Telefono>(
    {
      url: `/simaveh/Telefonos(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetTelefonoQueryKey = (id: number, params?: GetTelefonoParams) => {
  return [`/simaveh/Telefonos(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetTelefonoQueryOptions = <
  TData = Awaited<ReturnType<typeof getTelefono>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetTelefonoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetTelefonoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTelefono>>> = ({ signal }) =>
    getTelefono(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getTelefono>>,
    TError,
    TData
  >;
};

export type GetTelefonoQueryResult = NonNullable<Awaited<ReturnType<typeof getTelefono>>>;
export type GetTelefonoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Telefonos by key */
export function injectGetTelefono<
  TData = Awaited<ReturnType<typeof getTelefono>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetTelefonoParams | (() => GetTelefonoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTelefono>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getTelefono>>, TError, TData>>;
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
    return getGetTelefonoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceTelefono = (
  id: number,
  telefonoEscritura: TelefonoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Telefonos(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: telefonoEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceTelefonoMutationKey = () => ['replaceTelefono'] as const;

export const getReplaceTelefonoMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceTelefono>>,
      TError,
      ReplaceTelefonoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceTelefono>>,
  TError,
  ReplaceTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceTelefono>>, ReplaceTelefonoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceTelefono(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceTelefono>>>;
export type ReplaceTelefonoMutationBody = TelefonoEscritura;
export type ReplaceTelefonoMutationError = ErroresValidacion | void;
export type ReplaceTelefonoMutationVariables = { id: number; data: TelefonoEscritura };

/** @summary Reemplaza un/a Telefono existente (todas sus propiedades). */
export const injectReplaceTelefono = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceTelefono>>,
    TError,
    ReplaceTelefonoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceTelefono>>,
  TError,
  ReplaceTelefonoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceTelefonoMutationOptions = getReplaceTelefonoMutationOptions(http, options);

  return injectMutation(() => replaceTelefonoMutationOptions);
};
export const deleteTelefono = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Telefonos(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteTelefonoMutationKey = () => ['deleteTelefono'] as const;

export const getDeleteTelefonoMutationOptions = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteTelefono>>,
      TError,
      DeleteTelefonoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteTelefono>>,
  TError,
  DeleteTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteTelefono>>, DeleteTelefonoMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteTelefono(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteTelefono>>>;

export type DeleteTelefonoMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteTelefonoMutationVariables = { id: number };

/** @summary Delete entity from Telefonos */
export const injectDeleteTelefono = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteTelefono>>,
    TError,
    DeleteTelefonoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteTelefono>>,
  TError,
  DeleteTelefonoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteTelefonoMutationOptions = getDeleteTelefonoMutationOptions(http, options);

  return injectMutation(() => deleteTelefonoMutationOptions);
};
export const updateTelefono = (
  id: number,
  telefonoEscritura: TelefonoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Telefonos(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: telefonoEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateTelefonoMutationKey = () => ['updateTelefono'] as const;

export const getUpdateTelefonoMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateTelefono>>,
      TError,
      UpdateTelefonoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateTelefono>>,
  TError,
  UpdateTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateTelefono>>, UpdateTelefonoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateTelefono(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof updateTelefono>>>;
export type UpdateTelefonoMutationBody = TelefonoEscritura;
export type UpdateTelefonoMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateTelefonoMutationVariables = { id: number; data: TelefonoEscritura };

/** @summary Update entity in Telefonos */
export const injectUpdateTelefono = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateTelefono>>,
    TError,
    UpdateTelefonoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateTelefono>>,
  TError,
  UpdateTelefonoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateTelefonoMutationOptions = getUpdateTelefonoMutationOptions(http, options);

  return injectMutation(() => updateTelefonoMutationOptions);
};
export const telefonosGetPersona = (
  id: number,
  params?: TelefonosGetPersonaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Persona>(
    {
      url: `/simaveh/Telefonos(${id})/Persona`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getTelefonosGetPersonaQueryKey = (id: number, params?: TelefonosGetPersonaParams) => {
  return [`/simaveh/Telefonos(${id})/Persona`, ...(params ? [params] : [])] as const;
};

export const getTelefonosGetPersonaQueryOptions = <
  TData = Awaited<ReturnType<typeof telefonosGetPersona>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: TelefonosGetPersonaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof telefonosGetPersona>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getTelefonosGetPersonaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof telefonosGetPersona>>> = ({ signal }) =>
    telefonosGetPersona(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof telefonosGetPersona>>,
    TError,
    TData
  >;
};

export type TelefonosGetPersonaQueryResult = NonNullable<Awaited<ReturnType<typeof telefonosGetPersona>>>;
export type TelefonosGetPersonaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Persona from Telefonos */
export function injectTelefonosGetPersona<
  TData = Awaited<ReturnType<typeof telefonosGetPersona>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: TelefonosGetPersonaParams | (() => TelefonosGetPersonaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof telefonosGetPersona>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof telefonosGetPersona>>, TError, TData>>;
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
    return getTelefonosGetPersonaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const telefonosUpdateRef = (
  id: number,
  navigationProperty: 'Persona' | 'TipoTelefono',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Telefonos(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getTelefonosUpdateRefMutationKey = () => ['telefonosUpdateRef'] as const;

export const getTelefonosUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof telefonosUpdateRef>>,
      TError,
      TelefonosUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof telefonosUpdateRef>>,
  TError,
  TelefonosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getTelefonosUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof telefonosUpdateRef>>,
    TelefonosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return telefonosUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type TelefonosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof telefonosUpdateRef>>>;
export type TelefonosUpdateRefMutationBody = ReferenceUpdate;
export type TelefonosUpdateRefMutationError = ErroresValidacion | void;
export type TelefonosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Persona' | 'TipoTelefono';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Telefono. */
export const injectTelefonosUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof telefonosUpdateRef>>,
    TError,
    TelefonosUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof telefonosUpdateRef>>,
  TError,
  TelefonosUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const telefonosUpdateRefMutationOptions = getTelefonosUpdateRefMutationOptions(http, options);

  return injectMutation(() => telefonosUpdateRefMutationOptions);
};
