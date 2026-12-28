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
  CategoriaMarcaCollectionResponseResponse,
  ErrorResponse,
  ErroresValidacion,
  GetMarcaParams,
  ListMarcaParams,
  Marca,
  MarcaCollectionResponseResponse,
  MarcasListCategoriasParams,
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
export const listMarca = (
  params?: ListMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<MarcaCollectionResponseResponse>(
    { url: `/simaveh/Marcas`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListMarcaQueryKey = (params?: ListMarcaParams) => {
  return [`/simaveh/Marcas`, ...(params ? [params] : [])] as const;
};

export const getListMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof listMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListMarcaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListMarcaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listMarca>>> = ({ signal }) => listMarca(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listMarca>>,
    TError,
    TData
  >;
};

export type ListMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof listMarca>>>;
export type ListMarcaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from Marcas */
export function injectListMarca<
  TData = Awaited<ReturnType<typeof listMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListMarcaParams | (() => ListMarcaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listMarca>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listMarca>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListMarcaQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createMarca = (marca: Marca, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<Marca>(
    { url: `/simaveh/Marcas`, method: 'POST', headers: { 'Content-Type': 'application/json' }, data: marca, signal },
    options,
  );
};

export const getCreateMarcaMutationKey = () => ['createMarca'] as const;

export const getCreateMarcaMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createMarca>>,
      TError,
      CreateMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof createMarca>>, TError, CreateMarcaMutationVariables, TContext> => {
  const mutationKey = getCreateMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createMarca>>, CreateMarcaMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createMarca(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof createMarca>>>;
export type CreateMarcaMutationBody = Marca;
export type CreateMarcaMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateMarcaMutationVariables = { data: Marca };

/** @summary Add new entity to Marcas */
export const injectCreateMarca = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createMarca>>,
    TError,
    CreateMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof createMarca>>, TError, CreateMarcaMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const createMarcaMutationOptions = getCreateMarcaMutationOptions(http, options);

  return injectMutation(() => createMarcaMutationOptions);
};
export const getMarca = (
  id: number,
  params?: GetMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Marca>(
    { url: `/simaveh/Marcas(${id})`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getGetMarcaQueryKey = (id: number, params?: GetMarcaParams) => {
  return [`/simaveh/Marcas(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof getMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetMarcaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getMarca>>> = ({ signal }) =>
    getMarca(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getMarca>>,
    TError,
    TData
  >;
};

export type GetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof getMarca>>>;
export type GetMarcaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from Marcas by key */
export function injectGetMarca<
  TData = Awaited<ReturnType<typeof getMarca>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetMarcaParams | (() => GetMarcaParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getMarca>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getMarca>>, TError, TData>>;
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
    return getGetMarcaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceMarca = (
  id: number,
  marca: Marca,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Marcas(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: marca,
      signal,
    },
    options,
  );
};

export const getReplaceMarcaMutationKey = () => ['replaceMarca'] as const;

export const getReplaceMarcaMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceMarca>>,
      TError,
      ReplaceMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof replaceMarca>>, TError, ReplaceMarcaMutationVariables, TContext> => {
  const mutationKey = getReplaceMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceMarca>>, ReplaceMarcaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceMarca(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceMarca>>>;
export type ReplaceMarcaMutationBody = Marca;
export type ReplaceMarcaMutationError = ErroresValidacion | void;
export type ReplaceMarcaMutationVariables = { id: number; data: Marca };

/** @summary Reemplaza un/a Marca existente (todas sus propiedades). */
export const injectReplaceMarca = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceMarca>>,
    TError,
    ReplaceMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof replaceMarca>>, TError, ReplaceMarcaMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const replaceMarcaMutationOptions = getReplaceMarcaMutationOptions(http, options);

  return injectMutation(() => replaceMarcaMutationOptions);
};
export const deleteMarca = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Marcas(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteMarcaMutationKey = () => ['deleteMarca'] as const;

export const getDeleteMarcaMutationOptions = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteMarca>>,
      TError,
      DeleteMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof deleteMarca>>, TError, DeleteMarcaMutationVariables, TContext> => {
  const mutationKey = getDeleteMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteMarca>>, DeleteMarcaMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteMarca(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteMarca>>>;

export type DeleteMarcaMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteMarcaMutationVariables = { id: number };

/** @summary Delete entity from Marcas */
export const injectDeleteMarca = <TError = void | ErroresValidacion | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteMarca>>,
    TError,
    DeleteMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof deleteMarca>>, TError, DeleteMarcaMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const deleteMarcaMutationOptions = getDeleteMarcaMutationOptions(http, options);

  return injectMutation(() => deleteMarcaMutationOptions);
};
export const updateMarca = (
  id: number,
  marca: Marca,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Marcas(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: marca,
      signal,
    },
    options,
  );
};

export const getUpdateMarcaMutationKey = () => ['updateMarca'] as const;

export const getUpdateMarcaMutationOptions = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateMarca>>,
      TError,
      UpdateMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof updateMarca>>, TError, UpdateMarcaMutationVariables, TContext> => {
  const mutationKey = getUpdateMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateMarca>>, UpdateMarcaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateMarca(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof updateMarca>>>;
export type UpdateMarcaMutationBody = Marca;
export type UpdateMarcaMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateMarcaMutationVariables = { id: number; data: Marca };

/** @summary Update entity in Marcas */
export const injectUpdateMarca = <TError = ErroresValidacion | void | ErrorResponse, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateMarca>>,
    TError,
    UpdateMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof updateMarca>>, TError, UpdateMarcaMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const updateMarcaMutationOptions = getUpdateMarcaMutationOptions(http, options);

  return injectMutation(() => updateMarcaMutationOptions);
};
export const marcasListCategorias = (
  id: number,
  params?: MarcasListCategoriasParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<CategoriaMarcaCollectionResponseResponse>(
    {
      url: `/simaveh/Marcas(${id})/Categorias`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getMarcasListCategoriasQueryKey = (id: number, params?: MarcasListCategoriasParams) => {
  return [`/simaveh/Marcas(${id})/Categorias`, ...(params ? [params] : [])] as const;
};

export const getMarcasListCategoriasQueryOptions = <
  TData = Awaited<ReturnType<typeof marcasListCategorias>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: MarcasListCategoriasParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof marcasListCategorias>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getMarcasListCategoriasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof marcasListCategorias>>> = ({ signal }) =>
    marcasListCategorias(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof marcasListCategorias>>,
    TError,
    TData
  >;
};

export type MarcasListCategoriasQueryResult = NonNullable<Awaited<ReturnType<typeof marcasListCategorias>>>;
export type MarcasListCategoriasQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Categorias from Marcas */
export function injectMarcasListCategorias<
  TData = Awaited<ReturnType<typeof marcasListCategorias>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: MarcasListCategoriasParams | (() => MarcasListCategoriasParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof marcasListCategorias>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof marcasListCategorias>>, TError, TData>>;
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
    return getMarcasListCategoriasQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const marcasDeleteRef = (
  id: number,
  navigationProperty: 'Categorias',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/Marcas(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getMarcasDeleteRefMutationKey = () => ['marcasDeleteRef'] as const;

export const getMarcasDeleteRefMutationOptions = <TError = void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof marcasDeleteRef>>,
      TError,
      MarcasDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof marcasDeleteRef>>,
  TError,
  MarcasDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getMarcasDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof marcasDeleteRef>>, MarcasDeleteRefMutationVariables> = (
    props,
  ) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return marcasDeleteRef(id, navigationProperty, idRelacionado, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type MarcasDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof marcasDeleteRef>>>;

export type MarcasDeleteRefMutationError = void;
export type MarcasDeleteRefMutationVariables = { id: number; navigationProperty: 'Categorias'; idRelacionado: string };

/** @summary Quita una entidad relacionada de una coleccion de Marca. */
export const injectMarcasDeleteRef = <TError = void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof marcasDeleteRef>>,
    TError,
    MarcasDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof marcasDeleteRef>>,
  TError,
  MarcasDeleteRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const marcasDeleteRefMutationOptions = getMarcasDeleteRefMutationOptions(http, options);

  return injectMutation(() => marcasDeleteRefMutationOptions);
};
export const marcasCreateRef = (
  id: number,
  navigationProperty: 'Categorias',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Marcas(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getMarcasCreateRefMutationKey = () => ['marcasCreateRef'] as const;

export const getMarcasCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof marcasCreateRef>>,
      TError,
      MarcasCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof marcasCreateRef>>,
  TError,
  MarcasCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getMarcasCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof marcasCreateRef>>, MarcasCreateRefMutationVariables> = (
    props,
  ) => {
    const { id, navigationProperty, data } = props ?? {};

    return marcasCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type MarcasCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof marcasCreateRef>>>;
export type MarcasCreateRefMutationBody = ReferenceCreate;
export type MarcasCreateRefMutationError = ErroresValidacion | void;
export type MarcasCreateRefMutationVariables = { id: number; navigationProperty: 'Categorias'; data: ReferenceCreate };

/** @summary Agrega una entidad existente a una coleccion de Marca. */
export const injectMarcasCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof marcasCreateRef>>,
    TError,
    MarcasCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof marcasCreateRef>>,
  TError,
  MarcasCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const marcasCreateRefMutationOptions = getMarcasCreateRefMutationOptions(http, options);

  return injectMutation(() => marcasCreateRefMutationOptions);
};
