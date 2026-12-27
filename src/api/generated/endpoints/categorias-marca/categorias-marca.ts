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
  CategoriaMarca,
  CategoriaMarcaCollectionResponseResponse,
  CategoriasMarcaListMarcasParams,
  ErrorResponse,
  ErroresValidacion,
  GetCategoriaMarcaParams,
  ListCategoriaMarcaParams,
  MarcaCollectionResponseResponse,
  ReferenceCreate,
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
export const listCategoriaMarca = (
  params?: ListCategoriaMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<CategoriaMarcaCollectionResponseResponse>(
    { url: `/simaveh/CategoriasMarca`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListCategoriaMarcaQueryKey = (params?: ListCategoriaMarcaParams) => {
  return [`/simaveh/CategoriasMarca`, ...(params ? [params] : [])] as const;
};

export const getListCategoriaMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof listCategoriaMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListCategoriaMarcaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listCategoriaMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListCategoriaMarcaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listCategoriaMarca>>> = ({ signal }) =>
    listCategoriaMarca(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listCategoriaMarca>>,
    TError,
    TData
  >;
};

export type ListCategoriaMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof listCategoriaMarca>>>;
export type ListCategoriaMarcaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from CategoriasMarca */
export function injectListCategoriaMarca<
  TData = Awaited<ReturnType<typeof listCategoriaMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListCategoriaMarcaParams | (() => ListCategoriaMarcaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listCategoriaMarca>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listCategoriaMarca>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListCategoriaMarcaQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createCategoriaMarca = (
  categoriaMarca: CategoriaMarca,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<CategoriaMarca>(
    {
      url: `/simaveh/CategoriasMarca`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: categoriaMarca,
      signal,
    },
    options,
  );
};

export const getCreateCategoriaMarcaMutationKey = () => ['createCategoriaMarca'] as const;

export const getCreateCategoriaMarcaMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createCategoriaMarca>>,
      TError,
      CreateCategoriaMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createCategoriaMarca>>,
  TError,
  CreateCategoriaMarcaMutationVariables,
  TContext
> => {
  const mutationKey = getCreateCategoriaMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createCategoriaMarca>>,
    CreateCategoriaMarcaMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createCategoriaMarca(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateCategoriaMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof createCategoriaMarca>>>;
export type CreateCategoriaMarcaMutationBody = CategoriaMarca;
export type CreateCategoriaMarcaMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateCategoriaMarcaMutationVariables = { data: CategoriaMarca };

/** @summary Add new entity to CategoriasMarca */
export const injectCreateCategoriaMarca = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createCategoriaMarca>>,
    TError,
    CreateCategoriaMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createCategoriaMarca>>,
  TError,
  CreateCategoriaMarcaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createCategoriaMarcaMutationOptions = getCreateCategoriaMarcaMutationOptions(http, options);

  return injectMutation(() => createCategoriaMarcaMutationOptions);
};
export const getCategoriaMarca = (
  id: number,
  params?: GetCategoriaMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<CategoriaMarca>(
    {
      url: `/simaveh/CategoriasMarca(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetCategoriaMarcaQueryKey = (id: number, params?: GetCategoriaMarcaParams) => {
  return [`/simaveh/CategoriasMarca(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetCategoriaMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof getCategoriaMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetCategoriaMarcaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getCategoriaMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetCategoriaMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getCategoriaMarca>>> = ({ signal }) =>
    getCategoriaMarca(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getCategoriaMarca>>,
    TError,
    TData
  >;
};

export type GetCategoriaMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof getCategoriaMarca>>>;
export type GetCategoriaMarcaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from CategoriasMarca by key */
export function injectGetCategoriaMarca<
  TData = Awaited<ReturnType<typeof getCategoriaMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetCategoriaMarcaParams | (() => GetCategoriaMarcaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getCategoriaMarca>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getCategoriaMarca>>, TError, TData>>;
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
    return getGetCategoriaMarcaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceCategoriaMarca = (
  id: number,
  categoriaMarca: CategoriaMarca,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/CategoriasMarca(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: categoriaMarca,
      signal,
    },
    options,
  );
};

export const getReplaceCategoriaMarcaMutationKey = () => ['replaceCategoriaMarca'] as const;

export const getReplaceCategoriaMarcaMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceCategoriaMarca>>,
      TError,
      ReplaceCategoriaMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceCategoriaMarca>>,
  TError,
  ReplaceCategoriaMarcaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceCategoriaMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceCategoriaMarca>>,
    ReplaceCategoriaMarcaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceCategoriaMarca(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceCategoriaMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceCategoriaMarca>>>;
export type ReplaceCategoriaMarcaMutationBody = CategoriaMarca;
export type ReplaceCategoriaMarcaMutationError = ErroresValidacion | void;
export type ReplaceCategoriaMarcaMutationVariables = { id: number; data: CategoriaMarca };

/** @summary Reemplaza un/a CategoriaMarca existente (todas sus propiedades). */
export const injectReplaceCategoriaMarca = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceCategoriaMarca>>,
    TError,
    ReplaceCategoriaMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceCategoriaMarca>>,
  TError,
  ReplaceCategoriaMarcaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceCategoriaMarcaMutationOptions = getReplaceCategoriaMarcaMutationOptions(http, options);

  return injectMutation(() => replaceCategoriaMarcaMutationOptions);
};
export const deleteCategoriaMarca = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/CategoriasMarca(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteCategoriaMarcaMutationKey = () => ['deleteCategoriaMarca'] as const;

export const getDeleteCategoriaMarcaMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteCategoriaMarca>>,
      TError,
      DeleteCategoriaMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteCategoriaMarca>>,
  TError,
  DeleteCategoriaMarcaMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteCategoriaMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteCategoriaMarca>>,
    DeleteCategoriaMarcaMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteCategoriaMarca(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteCategoriaMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteCategoriaMarca>>>;

export type DeleteCategoriaMarcaMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteCategoriaMarcaMutationVariables = { id: number };

/** @summary Delete entity from CategoriasMarca */
export const injectDeleteCategoriaMarca = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteCategoriaMarca>>,
    TError,
    DeleteCategoriaMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteCategoriaMarca>>,
  TError,
  DeleteCategoriaMarcaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteCategoriaMarcaMutationOptions = getDeleteCategoriaMarcaMutationOptions(http, options);

  return injectMutation(() => deleteCategoriaMarcaMutationOptions);
};
export const updateCategoriaMarca = (
  id: number,
  categoriaMarca: CategoriaMarca,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/CategoriasMarca(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: categoriaMarca,
      signal,
    },
    options,
  );
};

export const getUpdateCategoriaMarcaMutationKey = () => ['updateCategoriaMarca'] as const;

export const getUpdateCategoriaMarcaMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateCategoriaMarca>>,
      TError,
      UpdateCategoriaMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateCategoriaMarca>>,
  TError,
  UpdateCategoriaMarcaMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateCategoriaMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateCategoriaMarca>>,
    UpdateCategoriaMarcaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateCategoriaMarca(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateCategoriaMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof updateCategoriaMarca>>>;
export type UpdateCategoriaMarcaMutationBody = CategoriaMarca;
export type UpdateCategoriaMarcaMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateCategoriaMarcaMutationVariables = { id: number; data: CategoriaMarca };

/** @summary Update entity in CategoriasMarca */
export const injectUpdateCategoriaMarca = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateCategoriaMarca>>,
    TError,
    UpdateCategoriaMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateCategoriaMarca>>,
  TError,
  UpdateCategoriaMarcaMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateCategoriaMarcaMutationOptions = getUpdateCategoriaMarcaMutationOptions(http, options);

  return injectMutation(() => updateCategoriaMarcaMutationOptions);
};
export const categoriasMarcaListMarcas = (
  id: number,
  params?: CategoriasMarcaListMarcasParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<MarcaCollectionResponseResponse>(
    {
      url: `/simaveh/CategoriasMarca(${id})/Marcas`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getCategoriasMarcaListMarcasQueryKey = (id: number, params?: CategoriasMarcaListMarcasParams) => {
  return [`/simaveh/CategoriasMarca(${id})/Marcas`, ...(params ? [params] : [])] as const;
};

export const getCategoriasMarcaListMarcasQueryOptions = <
  TData = Awaited<ReturnType<typeof categoriasMarcaListMarcas>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: CategoriasMarcaListMarcasParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getCategoriasMarcaListMarcasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>> = ({ signal }) =>
    categoriasMarcaListMarcas(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof categoriasMarcaListMarcas>>,
    TError,
    TData
  >;
};

export type CategoriasMarcaListMarcasQueryResult = NonNullable<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>>;
export type CategoriasMarcaListMarcasQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Marcas from CategoriasMarca */
export function injectCategoriasMarcaListMarcas<
  TData = Awaited<ReturnType<typeof categoriasMarcaListMarcas>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: CategoriasMarcaListMarcasParams | (() => CategoriasMarcaListMarcasParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>, TError, TData>>;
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
    return getCategoriasMarcaListMarcasQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const categoriasMarcaDeleteRef = (
  id: number,
  navigationProperty: 'Marcas',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/CategoriasMarca(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getCategoriasMarcaDeleteRefMutationKey = () => ['categoriasMarcaDeleteRef'] as const;

export const getCategoriasMarcaDeleteRefMutationOptions = <TError = void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof categoriasMarcaDeleteRef>>,
      TError,
      CategoriasMarcaDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof categoriasMarcaDeleteRef>>,
  TError,
  CategoriasMarcaDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getCategoriasMarcaDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof categoriasMarcaDeleteRef>>,
    CategoriasMarcaDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return categoriasMarcaDeleteRef(id, navigationProperty, idRelacionado, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CategoriasMarcaDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof categoriasMarcaDeleteRef>>>;

export type CategoriasMarcaDeleteRefMutationError = void;
export type CategoriasMarcaDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'Marcas';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de CategoriaMarca. */
export const injectCategoriasMarcaDeleteRef = <TError = void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof categoriasMarcaDeleteRef>>,
    TError,
    CategoriasMarcaDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof categoriasMarcaDeleteRef>>,
  TError,
  CategoriasMarcaDeleteRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const categoriasMarcaDeleteRefMutationOptions = getCategoriasMarcaDeleteRefMutationOptions(http, options);

  return injectMutation(() => categoriasMarcaDeleteRefMutationOptions);
};
export const categoriasMarcaCreateRef = (
  id: number,
  navigationProperty: 'Marcas',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/CategoriasMarca(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getCategoriasMarcaCreateRefMutationKey = () => ['categoriasMarcaCreateRef'] as const;

export const getCategoriasMarcaCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof categoriasMarcaCreateRef>>,
      TError,
      CategoriasMarcaCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof categoriasMarcaCreateRef>>,
  TError,
  CategoriasMarcaCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getCategoriasMarcaCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof categoriasMarcaCreateRef>>,
    CategoriasMarcaCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return categoriasMarcaCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CategoriasMarcaCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof categoriasMarcaCreateRef>>>;
export type CategoriasMarcaCreateRefMutationBody = ReferenceCreate;
export type CategoriasMarcaCreateRefMutationError = ErroresValidacion | void;
export type CategoriasMarcaCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Marcas';
  data: ReferenceCreate;
};

/** @summary Agrega una entidad existente a una coleccion de CategoriaMarca. */
export const injectCategoriasMarcaCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof categoriasMarcaCreateRef>>,
    TError,
    CategoriasMarcaCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof categoriasMarcaCreateRef>>,
  TError,
  CategoriasMarcaCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const categoriasMarcaCreateRefMutationOptions = getCategoriasMarcaCreateRefMutationOptions(http, options);

  return injectMutation(() => categoriasMarcaCreateRefMutationOptions);
};
