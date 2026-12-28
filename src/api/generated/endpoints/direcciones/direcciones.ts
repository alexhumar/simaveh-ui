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
  Direccion,
  DireccionCollectionResponseResponse,
  DireccionEscritura,
  ErrorResponse,
  ErroresValidacion,
  GetDireccionParams,
  ListDireccionParams,
  Localidad,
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
export const listDireccion = (
  params?: ListDireccionParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<DireccionCollectionResponseResponse>(
    { url: `/simaveh/Direcciones`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListDireccionQueryKey = (params?: ListDireccionParams) => {
  return [`/simaveh/Direcciones`, ...(params ? [params] : [])] as const;
};

export const getListDireccionQueryOptions = <
  TData = Awaited<ReturnType<typeof listDireccion>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListDireccionParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listDireccion>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListDireccionQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listDireccion>>> = ({ signal }) =>
    listDireccion(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listDireccion>>,
    TError,
    TData
  >;
};

export type ListDireccionQueryResult = NonNullable<Awaited<ReturnType<typeof listDireccion>>>;
export type ListDireccionQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Direcciones */
export function injectListDireccion<
  TData = Awaited<ReturnType<typeof listDireccion>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListDireccionParams | (() => ListDireccionParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listDireccion>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listDireccion>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListDireccionQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createDireccion = (
  direccionEscritura: DireccionEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Direccion>(
    {
      url: `/simaveh/Direcciones`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: direccionEscritura,
      signal,
    },
    options,
  );
};

export const getCreateDireccionMutationKey = () => ['createDireccion'] as const;

export const getCreateDireccionMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createDireccion>>,
      TError,
      CreateDireccionMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createDireccion>>,
  TError,
  CreateDireccionMutationVariables,
  TContext
> => {
  const mutationKey = getCreateDireccionMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createDireccion>>, CreateDireccionMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createDireccion(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateDireccionMutationResult = NonNullable<Awaited<ReturnType<typeof createDireccion>>>;
export type CreateDireccionMutationBody = DireccionEscritura;
export type CreateDireccionMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateDireccionMutationVariables = { data: DireccionEscritura };

/** @summary Add new entity to Direcciones */
export const injectCreateDireccion = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createDireccion>>,
    TError,
    CreateDireccionMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createDireccion>>,
  TError,
  CreateDireccionMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createDireccionMutationOptions = getCreateDireccionMutationOptions(http, options);

  return injectMutation(() => createDireccionMutationOptions);
};
export const getDireccion = (
  id: number,
  params?: GetDireccionParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Direccion>(
    {
      url: `/simaveh/Direcciones(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetDireccionQueryKey = (id: number, params?: GetDireccionParams) => {
  return [`/simaveh/Direcciones(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetDireccionQueryOptions = <
  TData = Awaited<ReturnType<typeof getDireccion>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetDireccionParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getDireccion>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetDireccionQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getDireccion>>> = ({ signal }) =>
    getDireccion(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getDireccion>>,
    TError,
    TData
  >;
};

export type GetDireccionQueryResult = NonNullable<Awaited<ReturnType<typeof getDireccion>>>;
export type GetDireccionQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Direcciones by key */
export function injectGetDireccion<
  TData = Awaited<ReturnType<typeof getDireccion>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetDireccionParams | (() => GetDireccionParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getDireccion>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getDireccion>>, TError, TData>>;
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
    return getGetDireccionQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceDireccion = (
  id: number,
  direccionEscritura: DireccionEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Direcciones(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: direccionEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceDireccionMutationKey = () => ['replaceDireccion'] as const;

export const getReplaceDireccionMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceDireccion>>,
      TError,
      ReplaceDireccionMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceDireccion>>,
  TError,
  ReplaceDireccionMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceDireccionMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceDireccion>>,
    ReplaceDireccionMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceDireccion(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceDireccionMutationResult = NonNullable<Awaited<ReturnType<typeof replaceDireccion>>>;
export type ReplaceDireccionMutationBody = DireccionEscritura;
export type ReplaceDireccionMutationError = ErroresValidacion | void;
export type ReplaceDireccionMutationVariables = { id: number; data: DireccionEscritura };

/** @summary Reemplaza un/a Direccion existente (todas sus propiedades). */
export const injectReplaceDireccion = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceDireccion>>,
    TError,
    ReplaceDireccionMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceDireccion>>,
  TError,
  ReplaceDireccionMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceDireccionMutationOptions = getReplaceDireccionMutationOptions(http, options);

  return injectMutation(() => replaceDireccionMutationOptions);
};
export const deleteDireccion = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Direcciones(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteDireccionMutationKey = () => ['deleteDireccion'] as const;

export const getDeleteDireccionMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteDireccion>>,
      TError,
      DeleteDireccionMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteDireccion>>,
  TError,
  DeleteDireccionMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteDireccionMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteDireccion>>, DeleteDireccionMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteDireccion(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteDireccionMutationResult = NonNullable<Awaited<ReturnType<typeof deleteDireccion>>>;

export type DeleteDireccionMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteDireccionMutationVariables = { id: number };

/** @summary Delete entity from Direcciones */
export const injectDeleteDireccion = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteDireccion>>,
    TError,
    DeleteDireccionMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteDireccion>>,
  TError,
  DeleteDireccionMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteDireccionMutationOptions = getDeleteDireccionMutationOptions(http, options);

  return injectMutation(() => deleteDireccionMutationOptions);
};
export const updateDireccion = (
  id: number,
  direccionEscritura: DireccionEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Direcciones(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: direccionEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateDireccionMutationKey = () => ['updateDireccion'] as const;

export const getUpdateDireccionMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateDireccion>>,
      TError,
      UpdateDireccionMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateDireccion>>,
  TError,
  UpdateDireccionMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateDireccionMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateDireccion>>, UpdateDireccionMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateDireccion(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateDireccionMutationResult = NonNullable<Awaited<ReturnType<typeof updateDireccion>>>;
export type UpdateDireccionMutationBody = DireccionEscritura;
export type UpdateDireccionMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateDireccionMutationVariables = { id: number; data: DireccionEscritura };

/** @summary Update entity in Direcciones */
export const injectUpdateDireccion = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateDireccion>>,
    TError,
    UpdateDireccionMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateDireccion>>,
  TError,
  UpdateDireccionMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateDireccionMutationOptions = getUpdateDireccionMutationOptions(http, options);

  return injectMutation(() => updateDireccionMutationOptions);
};
export const direccionesGetLocalidad = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Localidad>({ url: `/simaveh/Direcciones(${id})/Localidad`, method: 'GET', signal }, options);
};

export const getDireccionesGetLocalidadQueryKey = (id: number) => {
  return [`/simaveh/Direcciones(${id})/Localidad`] as const;
};

export const getDireccionesGetLocalidadQueryOptions = <
  TData = Awaited<ReturnType<typeof direccionesGetLocalidad>>,
  TError = void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof direccionesGetLocalidad>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getDireccionesGetLocalidadQueryKey(id);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof direccionesGetLocalidad>>> = ({ signal }) =>
    direccionesGetLocalidad(id, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof direccionesGetLocalidad>>,
    TError,
    TData
  >;
};

export type DireccionesGetLocalidadQueryResult = NonNullable<Awaited<ReturnType<typeof direccionesGetLocalidad>>>;
export type DireccionesGetLocalidadQueryError = void | ErrorResponse;

/** @summary Get Localidad from Direcciones */
export function injectDireccionesGetLocalidad<
  TData = Awaited<ReturnType<typeof direccionesGetLocalidad>>,
  TError = void | ErrorResponse,
>(
  id: number | (() => number),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof direccionesGetLocalidad>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof direccionesGetLocalidad>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _id = typeof id === 'function' ? id() : id;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getDireccionesGetLocalidadQueryOptions(http, _id, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const direccionesUpdateRef = (
  id: number,
  navigationProperty: 'Localidad',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Direcciones(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getDireccionesUpdateRefMutationKey = () => ['direccionesUpdateRef'] as const;

export const getDireccionesUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof direccionesUpdateRef>>,
      TError,
      DireccionesUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof direccionesUpdateRef>>,
  TError,
  DireccionesUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getDireccionesUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof direccionesUpdateRef>>,
    DireccionesUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return direccionesUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DireccionesUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof direccionesUpdateRef>>>;
export type DireccionesUpdateRefMutationBody = ReferenceUpdate;
export type DireccionesUpdateRefMutationError = ErroresValidacion | void;
export type DireccionesUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Localidad';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Direccion. */
export const injectDireccionesUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof direccionesUpdateRef>>,
    TError,
    DireccionesUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof direccionesUpdateRef>>,
  TError,
  DireccionesUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const direccionesUpdateRefMutationOptions = getDireccionesUpdateRefMutationOptions(http, options);

  return injectMutation(() => direccionesUpdateRefMutationOptions);
};
