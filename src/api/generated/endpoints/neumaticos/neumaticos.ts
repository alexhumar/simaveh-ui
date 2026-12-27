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
  GetNeumaticoParams,
  ListNeumaticoParams,
  Marca,
  Neumatico,
  NeumaticoCollectionResponseResponse,
  NeumaticoEscritura,
  NeumaticosGetMarcaParams,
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
export const listNeumatico = (
  params?: ListNeumaticoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<NeumaticoCollectionResponseResponse>(
    { url: `/simaveh/Neumaticos`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListNeumaticoQueryKey = (params?: ListNeumaticoParams) => {
  return [`/simaveh/Neumaticos`, ...(params ? [params] : [])] as const;
};

export const getListNeumaticoQueryOptions = <
  TData = Awaited<ReturnType<typeof listNeumatico>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListNeumaticoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListNeumaticoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listNeumatico>>> = ({ signal }) =>
    listNeumatico(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listNeumatico>>,
    TError,
    TData
  >;
};

export type ListNeumaticoQueryResult = NonNullable<Awaited<ReturnType<typeof listNeumatico>>>;
export type ListNeumaticoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Neumaticos */
export function injectListNeumatico<
  TData = Awaited<ReturnType<typeof listNeumatico>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListNeumaticoParams | (() => ListNeumaticoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listNeumatico>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listNeumatico>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListNeumaticoQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createNeumatico = (
  neumaticoEscritura: NeumaticoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Neumatico>(
    {
      url: `/simaveh/Neumaticos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: neumaticoEscritura,
      signal,
    },
    options,
  );
};

export const getCreateNeumaticoMutationKey = () => ['createNeumatico'] as const;

export const getCreateNeumaticoMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createNeumatico>>,
      TError,
      CreateNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createNeumatico>>,
  TError,
  CreateNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createNeumatico>>, CreateNeumaticoMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createNeumatico(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof createNeumatico>>>;
export type CreateNeumaticoMutationBody = NeumaticoEscritura;
export type CreateNeumaticoMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateNeumaticoMutationVariables = { data: NeumaticoEscritura };

/** @summary Add new entity to Neumaticos */
export const injectCreateNeumatico = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createNeumatico>>,
    TError,
    CreateNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createNeumatico>>,
  TError,
  CreateNeumaticoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createNeumaticoMutationOptions = getCreateNeumaticoMutationOptions(http, options);

  return injectMutation(() => createNeumaticoMutationOptions);
};
export const getNeumatico = (
  id: number,
  params?: GetNeumaticoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Neumatico>(
    {
      url: `/simaveh/Neumaticos(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetNeumaticoQueryKey = (id: number, params?: GetNeumaticoParams) => {
  return [`/simaveh/Neumaticos(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetNeumaticoQueryOptions = <
  TData = Awaited<ReturnType<typeof getNeumatico>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetNeumaticoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetNeumaticoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getNeumatico>>> = ({ signal }) =>
    getNeumatico(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getNeumatico>>,
    TError,
    TData
  >;
};

export type GetNeumaticoQueryResult = NonNullable<Awaited<ReturnType<typeof getNeumatico>>>;
export type GetNeumaticoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Neumaticos by key */
export function injectGetNeumatico<
  TData = Awaited<ReturnType<typeof getNeumatico>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetNeumaticoParams | (() => GetNeumaticoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getNeumatico>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getNeumatico>>, TError, TData>>;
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
    return getGetNeumaticoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceNeumatico = (
  id: number,
  neumaticoEscritura: NeumaticoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Neumaticos(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: neumaticoEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceNeumaticoMutationKey = () => ['replaceNeumatico'] as const;

export const getReplaceNeumaticoMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceNeumatico>>,
      TError,
      ReplaceNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceNeumatico>>,
  TError,
  ReplaceNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceNeumatico>>,
    ReplaceNeumaticoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceNeumatico(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceNeumatico>>>;
export type ReplaceNeumaticoMutationBody = NeumaticoEscritura;
export type ReplaceNeumaticoMutationError = ErroresValidacion | void;
export type ReplaceNeumaticoMutationVariables = { id: number; data: NeumaticoEscritura };

/** @summary Reemplaza un/a Neumatico existente (todas sus propiedades). */
export const injectReplaceNeumatico = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceNeumatico>>,
    TError,
    ReplaceNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceNeumatico>>,
  TError,
  ReplaceNeumaticoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceNeumaticoMutationOptions = getReplaceNeumaticoMutationOptions(http, options);

  return injectMutation(() => replaceNeumaticoMutationOptions);
};
export const deleteNeumatico = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Neumaticos(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteNeumaticoMutationKey = () => ['deleteNeumatico'] as const;

export const getDeleteNeumaticoMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteNeumatico>>,
      TError,
      DeleteNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteNeumatico>>,
  TError,
  DeleteNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteNeumatico>>, DeleteNeumaticoMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteNeumatico(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteNeumatico>>>;

export type DeleteNeumaticoMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteNeumaticoMutationVariables = { id: number };

/** @summary Delete entity from Neumaticos */
export const injectDeleteNeumatico = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteNeumatico>>,
    TError,
    DeleteNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteNeumatico>>,
  TError,
  DeleteNeumaticoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteNeumaticoMutationOptions = getDeleteNeumaticoMutationOptions(http, options);

  return injectMutation(() => deleteNeumaticoMutationOptions);
};
export const updateNeumatico = (
  id: number,
  neumaticoEscritura: NeumaticoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Neumaticos(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: neumaticoEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateNeumaticoMutationKey = () => ['updateNeumatico'] as const;

export const getUpdateNeumaticoMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateNeumatico>>,
      TError,
      UpdateNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateNeumatico>>,
  TError,
  UpdateNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateNeumatico>>, UpdateNeumaticoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateNeumatico(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof updateNeumatico>>>;
export type UpdateNeumaticoMutationBody = NeumaticoEscritura;
export type UpdateNeumaticoMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateNeumaticoMutationVariables = { id: number; data: NeumaticoEscritura };

/** @summary Update entity in Neumaticos */
export const injectUpdateNeumatico = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateNeumatico>>,
    TError,
    UpdateNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateNeumatico>>,
  TError,
  UpdateNeumaticoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateNeumaticoMutationOptions = getUpdateNeumaticoMutationOptions(http, options);

  return injectMutation(() => updateNeumaticoMutationOptions);
};
export const neumaticosGetMarca = (
  id: number,
  params?: NeumaticosGetMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Marca>(
    {
      url: `/simaveh/Neumaticos(${id})/Marca`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getNeumaticosGetMarcaQueryKey = (id: number, params?: NeumaticosGetMarcaParams) => {
  return [`/simaveh/Neumaticos(${id})/Marca`, ...(params ? [params] : [])] as const;
};

export const getNeumaticosGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof neumaticosGetMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: NeumaticosGetMarcaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof neumaticosGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getNeumaticosGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof neumaticosGetMarca>>> = ({ signal }) =>
    neumaticosGetMarca(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof neumaticosGetMarca>>,
    TError,
    TData
  >;
};

export type NeumaticosGetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof neumaticosGetMarca>>>;
export type NeumaticosGetMarcaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Marca from Neumaticos */
export function injectNeumaticosGetMarca<
  TData = Awaited<ReturnType<typeof neumaticosGetMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: NeumaticosGetMarcaParams | (() => NeumaticosGetMarcaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof neumaticosGetMarca>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof neumaticosGetMarca>>, TError, TData>>;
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
    return getNeumaticosGetMarcaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const neumaticosUpdateRef = (
  id: number,
  navigationProperty: 'Marca',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Neumaticos(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getNeumaticosUpdateRefMutationKey = () => ['neumaticosUpdateRef'] as const;

export const getNeumaticosUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof neumaticosUpdateRef>>,
      TError,
      NeumaticosUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof neumaticosUpdateRef>>,
  TError,
  NeumaticosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getNeumaticosUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof neumaticosUpdateRef>>,
    NeumaticosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return neumaticosUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type NeumaticosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof neumaticosUpdateRef>>>;
export type NeumaticosUpdateRefMutationBody = ReferenceUpdate;
export type NeumaticosUpdateRefMutationError = ErroresValidacion | void;
export type NeumaticosUpdateRefMutationVariables = { id: number; navigationProperty: 'Marca'; data: ReferenceUpdate };

/** @summary Cambia la entidad relacionada de una navegacion simple de Neumatico. */
export const injectNeumaticosUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof neumaticosUpdateRef>>,
    TError,
    NeumaticosUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof neumaticosUpdateRef>>,
  TError,
  NeumaticosUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const neumaticosUpdateRefMutationOptions = getNeumaticosUpdateRefMutationOptions(http, options);

  return injectMutation(() => neumaticosUpdateRefMutationOptions);
};
