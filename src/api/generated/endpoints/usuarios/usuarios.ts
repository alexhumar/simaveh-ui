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
  GetUsuarioParams,
  ListUsuarioParams,
  ReferenceCreate,
  ReferenceUpdate,
  Telefono,
  TelefonoCollectionResponseResponse,
  TelefonoEscritura,
  TipoDocumento,
  Usuario,
  UsuarioCollectionResponseResponse,
  UsuarioEscritura,
  UsuariosGetTipoDocumentoParams,
  UsuariosListTelefonosParams,
  UsuariosListVehiculosParams,
  VehiculoCollectionResponseResponse,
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
export const listUsuario = (
  params?: ListUsuarioParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<UsuarioCollectionResponseResponse>(
    { url: `/simaveh/Usuarios`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListUsuarioQueryKey = (params?: ListUsuarioParams) => {
  return [`/simaveh/Usuarios`, ...(params ? [params] : [])] as const;
};

export const getListUsuarioQueryOptions = <
  TData = Awaited<ReturnType<typeof listUsuario>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListUsuarioParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listUsuario>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListUsuarioQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listUsuario>>> = ({ signal }) =>
    listUsuario(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listUsuario>>,
    TError,
    TData
  >;
};

export type ListUsuarioQueryResult = NonNullable<Awaited<ReturnType<typeof listUsuario>>>;
export type ListUsuarioQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Usuarios */
export function injectListUsuario<
  TData = Awaited<ReturnType<typeof listUsuario>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListUsuarioParams | (() => ListUsuarioParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listUsuario>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listUsuario>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListUsuarioQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createUsuario = (
  usuarioEscritura: UsuarioEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Usuario>(
    {
      url: `/simaveh/Usuarios`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: usuarioEscritura,
      signal,
    },
    options,
  );
};

export const getCreateUsuarioMutationKey = () => ['createUsuario'] as const;

export const getCreateUsuarioMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createUsuario>>,
      TError,
      CreateUsuarioMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createUsuario>>,
  TError,
  CreateUsuarioMutationVariables,
  TContext
> => {
  const mutationKey = getCreateUsuarioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createUsuario>>, CreateUsuarioMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createUsuario(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateUsuarioMutationResult = NonNullable<Awaited<ReturnType<typeof createUsuario>>>;
export type CreateUsuarioMutationBody = UsuarioEscritura;
export type CreateUsuarioMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateUsuarioMutationVariables = { data: UsuarioEscritura };

/** @summary Add new entity to Usuarios */
export const injectCreateUsuario = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createUsuario>>,
    TError,
    CreateUsuarioMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createUsuario>>,
  TError,
  CreateUsuarioMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createUsuarioMutationOptions = getCreateUsuarioMutationOptions(http, options);

  return injectMutation(() => createUsuarioMutationOptions);
};
export const getUsuario = (
  id: number,
  params?: GetUsuarioParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Usuario>(
    { url: `/simaveh/Usuarios(${id})`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getGetUsuarioQueryKey = (id: number, params?: GetUsuarioParams) => {
  return [`/simaveh/Usuarios(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetUsuarioQueryOptions = <
  TData = Awaited<ReturnType<typeof getUsuario>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetUsuarioParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getUsuario>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetUsuarioQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getUsuario>>> = ({ signal }) =>
    getUsuario(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getUsuario>>,
    TError,
    TData
  >;
};

export type GetUsuarioQueryResult = NonNullable<Awaited<ReturnType<typeof getUsuario>>>;
export type GetUsuarioQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Usuarios by key */
export function injectGetUsuario<
  TData = Awaited<ReturnType<typeof getUsuario>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetUsuarioParams | (() => GetUsuarioParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getUsuario>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getUsuario>>, TError, TData>>;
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
    return getGetUsuarioQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceUsuario = (
  id: number,
  usuarioEscritura: UsuarioEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Usuarios(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: usuarioEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceUsuarioMutationKey = () => ['replaceUsuario'] as const;

export const getReplaceUsuarioMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceUsuario>>,
      TError,
      ReplaceUsuarioMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceUsuario>>,
  TError,
  ReplaceUsuarioMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceUsuarioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceUsuario>>, ReplaceUsuarioMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceUsuario(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceUsuarioMutationResult = NonNullable<Awaited<ReturnType<typeof replaceUsuario>>>;
export type ReplaceUsuarioMutationBody = UsuarioEscritura;
export type ReplaceUsuarioMutationError = ErroresValidacion | void;
export type ReplaceUsuarioMutationVariables = { id: number; data: UsuarioEscritura };

/** @summary Reemplaza un/a Usuario existente (todas sus propiedades). */
export const injectReplaceUsuario = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceUsuario>>,
    TError,
    ReplaceUsuarioMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceUsuario>>,
  TError,
  ReplaceUsuarioMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceUsuarioMutationOptions = getReplaceUsuarioMutationOptions(http, options);

  return injectMutation(() => replaceUsuarioMutationOptions);
};
export const deleteUsuario = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Usuarios(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteUsuarioMutationKey = () => ['deleteUsuario'] as const;

export const getDeleteUsuarioMutationOptions = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteUsuario>>,
      TError,
      DeleteUsuarioMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteUsuario>>,
  TError,
  DeleteUsuarioMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteUsuarioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteUsuario>>, DeleteUsuarioMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteUsuario(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteUsuarioMutationResult = NonNullable<Awaited<ReturnType<typeof deleteUsuario>>>;

export type DeleteUsuarioMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteUsuarioMutationVariables = { id: number };

/** @summary Delete entity from Usuarios */
export const injectDeleteUsuario = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteUsuario>>,
    TError,
    DeleteUsuarioMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteUsuario>>,
  TError,
  DeleteUsuarioMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteUsuarioMutationOptions = getDeleteUsuarioMutationOptions(http, options);

  return injectMutation(() => deleteUsuarioMutationOptions);
};
export const updateUsuario = (
  id: number,
  usuarioEscritura: UsuarioEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Usuarios(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: usuarioEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateUsuarioMutationKey = () => ['updateUsuario'] as const;

export const getUpdateUsuarioMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateUsuario>>,
      TError,
      UpdateUsuarioMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateUsuario>>,
  TError,
  UpdateUsuarioMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateUsuarioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateUsuario>>, UpdateUsuarioMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateUsuario(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateUsuarioMutationResult = NonNullable<Awaited<ReturnType<typeof updateUsuario>>>;
export type UpdateUsuarioMutationBody = UsuarioEscritura;
export type UpdateUsuarioMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateUsuarioMutationVariables = { id: number; data: UsuarioEscritura };

/** @summary Update entity in Usuarios */
export const injectUpdateUsuario = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateUsuario>>,
    TError,
    UpdateUsuarioMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateUsuario>>,
  TError,
  UpdateUsuarioMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateUsuarioMutationOptions = getUpdateUsuarioMutationOptions(http, options);

  return injectMutation(() => updateUsuarioMutationOptions);
};
export const usuariosListTelefonos = (
  id: number,
  params?: UsuariosListTelefonosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TelefonoCollectionResponseResponse>(
    {
      url: `/simaveh/Usuarios(${id})/Telefonos`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getUsuariosListTelefonosQueryKey = (id: number, params?: UsuariosListTelefonosParams) => {
  return [`/simaveh/Usuarios(${id})/Telefonos`, ...(params ? [params] : [])] as const;
};

export const getUsuariosListTelefonosQueryOptions = <
  TData = Awaited<ReturnType<typeof usuariosListTelefonos>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: UsuariosListTelefonosParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof usuariosListTelefonos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getUsuariosListTelefonosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof usuariosListTelefonos>>> = ({ signal }) =>
    usuariosListTelefonos(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof usuariosListTelefonos>>,
    TError,
    TData
  >;
};

export type UsuariosListTelefonosQueryResult = NonNullable<Awaited<ReturnType<typeof usuariosListTelefonos>>>;
export type UsuariosListTelefonosQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Telefonos from Usuarios */
export function injectUsuariosListTelefonos<
  TData = Awaited<ReturnType<typeof usuariosListTelefonos>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: UsuariosListTelefonosParams | (() => UsuariosListTelefonosParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof usuariosListTelefonos>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof usuariosListTelefonos>>, TError, TData>>;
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
    return getUsuariosListTelefonosQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const usuariosCreateTelefonos = (
  id: number,
  telefonoEscritura: TelefonoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Telefono>(
    {
      url: `/simaveh/Usuarios(${id})/Telefonos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: telefonoEscritura,
      signal,
    },
    options,
  );
};

export const getUsuariosCreateTelefonosMutationKey = () => ['usuariosCreateTelefonos'] as const;

export const getUsuariosCreateTelefonosMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof usuariosCreateTelefonos>>,
      TError,
      UsuariosCreateTelefonosMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof usuariosCreateTelefonos>>,
  TError,
  UsuariosCreateTelefonosMutationVariables,
  TContext
> => {
  const mutationKey = getUsuariosCreateTelefonosMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof usuariosCreateTelefonos>>,
    UsuariosCreateTelefonosMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return usuariosCreateTelefonos(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UsuariosCreateTelefonosMutationResult = NonNullable<Awaited<ReturnType<typeof usuariosCreateTelefonos>>>;
export type UsuariosCreateTelefonosMutationBody = TelefonoEscritura;
export type UsuariosCreateTelefonosMutationError = ErroresValidacion | void;
export type UsuariosCreateTelefonosMutationVariables = { id: number; data: TelefonoEscritura };

/** @summary Crea un elemento de Telefonos ya vinculado a este/a Usuario. */
export const injectUsuariosCreateTelefonos = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof usuariosCreateTelefonos>>,
    TError,
    UsuariosCreateTelefonosMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof usuariosCreateTelefonos>>,
  TError,
  UsuariosCreateTelefonosMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const usuariosCreateTelefonosMutationOptions = getUsuariosCreateTelefonosMutationOptions(http, options);

  return injectMutation(() => usuariosCreateTelefonosMutationOptions);
};
export const usuariosGetTipoDocumento = (
  id: number,
  params?: UsuariosGetTipoDocumentoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoDocumento>(
    {
      url: `/simaveh/Usuarios(${id})/TipoDocumento`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getUsuariosGetTipoDocumentoQueryKey = (id: number, params?: UsuariosGetTipoDocumentoParams) => {
  return [`/simaveh/Usuarios(${id})/TipoDocumento`, ...(params ? [params] : [])] as const;
};

export const getUsuariosGetTipoDocumentoQueryOptions = <
  TData = Awaited<ReturnType<typeof usuariosGetTipoDocumento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: UsuariosGetTipoDocumentoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getUsuariosGetTipoDocumentoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>> = ({ signal }) =>
    usuariosGetTipoDocumento(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof usuariosGetTipoDocumento>>,
    TError,
    TData
  >;
};

export type UsuariosGetTipoDocumentoQueryResult = NonNullable<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>>;
export type UsuariosGetTipoDocumentoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get TipoDocumento from Usuarios */
export function injectUsuariosGetTipoDocumento<
  TData = Awaited<ReturnType<typeof usuariosGetTipoDocumento>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: UsuariosGetTipoDocumentoParams | (() => UsuariosGetTipoDocumentoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>, TError, TData>>;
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
    return getUsuariosGetTipoDocumentoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const usuariosListVehiculos = (
  id: number,
  params?: UsuariosListVehiculosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<VehiculoCollectionResponseResponse>(
    {
      url: `/simaveh/Usuarios(${id})/Vehiculos`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getUsuariosListVehiculosQueryKey = (id: number, params?: UsuariosListVehiculosParams) => {
  return [`/simaveh/Usuarios(${id})/Vehiculos`, ...(params ? [params] : [])] as const;
};

export const getUsuariosListVehiculosQueryOptions = <
  TData = Awaited<ReturnType<typeof usuariosListVehiculos>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: UsuariosListVehiculosParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof usuariosListVehiculos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getUsuariosListVehiculosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof usuariosListVehiculos>>> = ({ signal }) =>
    usuariosListVehiculos(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof usuariosListVehiculos>>,
    TError,
    TData
  >;
};

export type UsuariosListVehiculosQueryResult = NonNullable<Awaited<ReturnType<typeof usuariosListVehiculos>>>;
export type UsuariosListVehiculosQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Vehiculos from Usuarios */
export function injectUsuariosListVehiculos<
  TData = Awaited<ReturnType<typeof usuariosListVehiculos>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: UsuariosListVehiculosParams | (() => UsuariosListVehiculosParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof usuariosListVehiculos>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof usuariosListVehiculos>>, TError, TData>>;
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
    return getUsuariosListVehiculosQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const usuariosUpdateRef = (
  id: number,
  navigationProperty: 'TipoDocumento',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Usuarios(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getUsuariosUpdateRefMutationKey = () => ['usuariosUpdateRef'] as const;

export const getUsuariosUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof usuariosUpdateRef>>,
      TError,
      UsuariosUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof usuariosUpdateRef>>,
  TError,
  UsuariosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getUsuariosUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof usuariosUpdateRef>>,
    UsuariosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return usuariosUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UsuariosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof usuariosUpdateRef>>>;
export type UsuariosUpdateRefMutationBody = ReferenceUpdate;
export type UsuariosUpdateRefMutationError = ErroresValidacion | void;
export type UsuariosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'TipoDocumento';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Usuario. */
export const injectUsuariosUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof usuariosUpdateRef>>,
    TError,
    UsuariosUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof usuariosUpdateRef>>,
  TError,
  UsuariosUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const usuariosUpdateRefMutationOptions = getUsuariosUpdateRefMutationOptions(http, options);

  return injectMutation(() => usuariosUpdateRefMutationOptions);
};
export const usuariosCreateRef = (
  id: number,
  navigationProperty: 'Telefonos' | 'Vehiculos',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Usuarios(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getUsuariosCreateRefMutationKey = () => ['usuariosCreateRef'] as const;

export const getUsuariosCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof usuariosCreateRef>>,
      TError,
      UsuariosCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof usuariosCreateRef>>,
  TError,
  UsuariosCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getUsuariosCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof usuariosCreateRef>>,
    UsuariosCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return usuariosCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UsuariosCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof usuariosCreateRef>>>;
export type UsuariosCreateRefMutationBody = ReferenceCreate;
export type UsuariosCreateRefMutationError = ErroresValidacion | void;
export type UsuariosCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Telefonos' | 'Vehiculos';
  data: ReferenceCreate;
};

/** @summary Agrega una entidad existente a una coleccion de Usuario. */
export const injectUsuariosCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof usuariosCreateRef>>,
    TError,
    UsuariosCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof usuariosCreateRef>>,
  TError,
  UsuariosCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const usuariosCreateRefMutationOptions = getUsuariosCreateRefMutationOptions(http, options);

  return injectMutation(() => usuariosCreateRefMutationOptions);
};
