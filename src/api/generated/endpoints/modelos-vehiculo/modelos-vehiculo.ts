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
  AceiteCollectionResponseResponse,
  EquipamientoAirbags,
  ErrorResponse,
  ErroresValidacion,
  FuenteEnergiaCollectionResponseResponse,
  GetModeloVehiculoParams,
  GrupoModelo,
  ListModeloVehiculoParams,
  ModeloVehiculo,
  ModeloVehiculoCollectionResponseResponse,
  ModeloVehiculoEscritura,
  ModelosVehiculoGetAirbagsParams,
  ModelosVehiculoGetGrupoModeloParams,
  ModelosVehiculoGetTipoFuenteEnergiaParams,
  ModelosVehiculoListAceitesRecomendadosParams,
  ModelosVehiculoListFuentesEnergiaRecomendadasParams,
  ModelosVehiculoListPresionesNeumaticoRecomendadasParams,
  ModelosVehiculoListRepuestosRecomendadosParams,
  PresionNeumaticoCollectionResponseResponse,
  ReferenceCreate,
  ReferenceUpdate,
  RepuestoCollectionResponseResponse,
  TipoFuenteEnergia,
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
export const listModeloVehiculo = (
  params?: ListModeloVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculoCollectionResponseResponse>(
    { url: `/simaveh/ModelosVehiculo`, method: 'GET', params: filterParams(params ?? {}, new Set<string>([])), signal },
    options,
  );
};

export const getListModeloVehiculoQueryKey = (params?: ListModeloVehiculoParams) => {
  return [`/simaveh/ModelosVehiculo`, ...(params ? [params] : [])] as const;
};

export const getListModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof listModeloVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  params?: ListModeloVehiculoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listModeloVehiculo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListModeloVehiculoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listModeloVehiculo>>> = ({ signal }) =>
    listModeloVehiculo(params, http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listModeloVehiculo>>,
    TError,
    TData
  >;
};

export type ListModeloVehiculoQueryResult = NonNullable<Awaited<ReturnType<typeof listModeloVehiculo>>>;
export type ListModeloVehiculoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entities from ModelosVehiculo */
export function injectListModeloVehiculo<
  TData = Awaited<ReturnType<typeof listModeloVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  params?: ListModeloVehiculoParams | (() => ListModeloVehiculoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listModeloVehiculo>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listModeloVehiculo>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _params = typeof params === 'function' ? params() : params;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListModeloVehiculoQueryOptions(http, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createModeloVehiculo = (
  modeloVehiculoEscritura: ModeloVehiculoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculo>(
    {
      url: `/simaveh/ModelosVehiculo`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: modeloVehiculoEscritura,
      signal,
    },
    options,
  );
};

export const getCreateModeloVehiculoMutationKey = () => ['createModeloVehiculo'] as const;

export const getCreateModeloVehiculoMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createModeloVehiculo>>,
      TError,
      CreateModeloVehiculoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof createModeloVehiculo>>,
  TError,
  CreateModeloVehiculoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateModeloVehiculoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createModeloVehiculo>>,
    CreateModeloVehiculoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createModeloVehiculo(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateModeloVehiculoMutationResult = NonNullable<Awaited<ReturnType<typeof createModeloVehiculo>>>;
export type CreateModeloVehiculoMutationBody = ModeloVehiculoEscritura;
export type CreateModeloVehiculoMutationError = ErroresValidacion | void | ErrorResponse;
export type CreateModeloVehiculoMutationVariables = { data: ModeloVehiculoEscritura };

/** @summary Add new entity to ModelosVehiculo */
export const injectCreateModeloVehiculo = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createModeloVehiculo>>,
    TError,
    CreateModeloVehiculoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof createModeloVehiculo>>,
  TError,
  CreateModeloVehiculoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const createModeloVehiculoMutationOptions = getCreateModeloVehiculoMutationOptions(http, options);

  return injectMutation(() => createModeloVehiculoMutationOptions);
};
export const getModeloVehiculo = (
  id: number,
  params?: GetModeloVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculo>(
    {
      url: `/simaveh/ModelosVehiculo(${id})`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getGetModeloVehiculoQueryKey = (id: number, params?: GetModeloVehiculoParams) => {
  return [`/simaveh/ModelosVehiculo(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof getModeloVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: GetModeloVehiculoParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getModeloVehiculo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getModeloVehiculo>>> = ({ signal }) =>
    getModeloVehiculo(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getModeloVehiculo>>,
    TError,
    TData
  >;
};

export type GetModeloVehiculoQueryResult = NonNullable<Awaited<ReturnType<typeof getModeloVehiculo>>>;
export type GetModeloVehiculoQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get entity from ModelosVehiculo by key */
export function injectGetModeloVehiculo<
  TData = Awaited<ReturnType<typeof getModeloVehiculo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: GetModeloVehiculoParams | (() => GetModeloVehiculoParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getModeloVehiculo>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getModeloVehiculo>>, TError, TData>>;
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
    return getGetModeloVehiculoQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const replaceModeloVehiculo = (
  id: number,
  modeloVehiculoEscritura: ModeloVehiculoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ModelosVehiculo(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: modeloVehiculoEscritura,
      signal,
    },
    options,
  );
};

export const getReplaceModeloVehiculoMutationKey = () => ['replaceModeloVehiculo'] as const;

export const getReplaceModeloVehiculoMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof replaceModeloVehiculo>>,
      TError,
      ReplaceModeloVehiculoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof replaceModeloVehiculo>>,
  TError,
  ReplaceModeloVehiculoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceModeloVehiculoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceModeloVehiculo>>,
    ReplaceModeloVehiculoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceModeloVehiculo(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceModeloVehiculoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceModeloVehiculo>>>;
export type ReplaceModeloVehiculoMutationBody = ModeloVehiculoEscritura;
export type ReplaceModeloVehiculoMutationError = ErroresValidacion | void;
export type ReplaceModeloVehiculoMutationVariables = { id: number; data: ModeloVehiculoEscritura };

/** @summary Reemplaza un/a ModeloVehiculo existente (todas sus propiedades). */
export const injectReplaceModeloVehiculo = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof replaceModeloVehiculo>>,
    TError,
    ReplaceModeloVehiculoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof replaceModeloVehiculo>>,
  TError,
  ReplaceModeloVehiculoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const replaceModeloVehiculoMutationOptions = getReplaceModeloVehiculoMutationOptions(http, options);

  return injectMutation(() => replaceModeloVehiculoMutationOptions);
};
export const deleteModeloVehiculo = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/ModelosVehiculo(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteModeloVehiculoMutationKey = () => ['deleteModeloVehiculo'] as const;

export const getDeleteModeloVehiculoMutationOptions = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteModeloVehiculo>>,
      TError,
      DeleteModeloVehiculoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof deleteModeloVehiculo>>,
  TError,
  DeleteModeloVehiculoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteModeloVehiculoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteModeloVehiculo>>,
    DeleteModeloVehiculoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteModeloVehiculo(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteModeloVehiculoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteModeloVehiculo>>>;

export type DeleteModeloVehiculoMutationError = void | ErroresValidacion | ErrorResponse;
export type DeleteModeloVehiculoMutationVariables = { id: number };

/** @summary Delete entity from ModelosVehiculo */
export const injectDeleteModeloVehiculo = <
  TError = void | ErroresValidacion | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteModeloVehiculo>>,
    TError,
    DeleteModeloVehiculoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof deleteModeloVehiculo>>,
  TError,
  DeleteModeloVehiculoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const deleteModeloVehiculoMutationOptions = getDeleteModeloVehiculoMutationOptions(http, options);

  return injectMutation(() => deleteModeloVehiculoMutationOptions);
};
export const updateModeloVehiculo = (
  id: number,
  modeloVehiculoEscritura: ModeloVehiculoEscritura,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ModelosVehiculo(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: modeloVehiculoEscritura,
      signal,
    },
    options,
  );
};

export const getUpdateModeloVehiculoMutationKey = () => ['updateModeloVehiculo'] as const;

export const getUpdateModeloVehiculoMutationOptions = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateModeloVehiculo>>,
      TError,
      UpdateModeloVehiculoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof updateModeloVehiculo>>,
  TError,
  UpdateModeloVehiculoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateModeloVehiculoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateModeloVehiculo>>,
    UpdateModeloVehiculoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateModeloVehiculo(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateModeloVehiculoMutationResult = NonNullable<Awaited<ReturnType<typeof updateModeloVehiculo>>>;
export type UpdateModeloVehiculoMutationBody = ModeloVehiculoEscritura;
export type UpdateModeloVehiculoMutationError = ErroresValidacion | void | ErrorResponse;
export type UpdateModeloVehiculoMutationVariables = { id: number; data: ModeloVehiculoEscritura };

/** @summary Update entity in ModelosVehiculo */
export const injectUpdateModeloVehiculo = <
  TError = ErroresValidacion | void | ErrorResponse,
  TContext = unknown,
>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateModeloVehiculo>>,
    TError,
    UpdateModeloVehiculoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof updateModeloVehiculo>>,
  TError,
  UpdateModeloVehiculoMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const updateModeloVehiculoMutationOptions = getUpdateModeloVehiculoMutationOptions(http, options);

  return injectMutation(() => updateModeloVehiculoMutationOptions);
};
export const modelosVehiculoListAceitesRecomendados = (
  id: number,
  params?: ModelosVehiculoListAceitesRecomendadosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<AceiteCollectionResponseResponse>(
    {
      url: `/simaveh/ModelosVehiculo(${id})/AceitesRecomendados`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getModelosVehiculoListAceitesRecomendadosQueryKey = (
  id: number,
  params?: ModelosVehiculoListAceitesRecomendadosParams,
) => {
  return [`/simaveh/ModelosVehiculo(${id})/AceitesRecomendados`, ...(params ? [params] : [])] as const;
};

export const getModelosVehiculoListAceitesRecomendadosQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ModelosVehiculoListAceitesRecomendadosParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getModelosVehiculoListAceitesRecomendadosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>> = ({ signal }) =>
    modelosVehiculoListAceitesRecomendados(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>,
    TError,
    TData
  >;
};

export type ModelosVehiculoListAceitesRecomendadosQueryResult = NonNullable<
  Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>
>;
export type ModelosVehiculoListAceitesRecomendadosQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get AceitesRecomendados from ModelosVehiculo */
export function injectModelosVehiculoListAceitesRecomendados<
  TData = Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?:
    ModelosVehiculoListAceitesRecomendadosParams | (() => ModelosVehiculoListAceitesRecomendadosParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>, TError, TData>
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
    return getModelosVehiculoListAceitesRecomendadosQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const modelosVehiculoGetAirbags = (
  id: number,
  params?: ModelosVehiculoGetAirbagsParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EquipamientoAirbags>(
    {
      url: `/simaveh/ModelosVehiculo(${id})/Airbags`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getModelosVehiculoGetAirbagsQueryKey = (id: number, params?: ModelosVehiculoGetAirbagsParams) => {
  return [`/simaveh/ModelosVehiculo(${id})/Airbags`, ...(params ? [params] : [])] as const;
};

export const getModelosVehiculoGetAirbagsQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ModelosVehiculoGetAirbagsParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getModelosVehiculoGetAirbagsQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>> = ({ signal }) =>
    modelosVehiculoGetAirbags(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>,
    TError,
    TData
  >;
};

export type ModelosVehiculoGetAirbagsQueryResult = NonNullable<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>>;
export type ModelosVehiculoGetAirbagsQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get Airbags from ModelosVehiculo */
export function injectModelosVehiculoGetAirbags<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: ModelosVehiculoGetAirbagsParams | (() => ModelosVehiculoGetAirbagsParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>, TError, TData>>;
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
    return getModelosVehiculoGetAirbagsQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const modelosVehiculoListFuentesEnergiaRecomendadas = (
  id: number,
  params?: ModelosVehiculoListFuentesEnergiaRecomendadasParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<FuenteEnergiaCollectionResponseResponse>(
    {
      url: `/simaveh/ModelosVehiculo(${id})/FuentesEnergiaRecomendadas`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getModelosVehiculoListFuentesEnergiaRecomendadasQueryKey = (
  id: number,
  params?: ModelosVehiculoListFuentesEnergiaRecomendadasParams,
) => {
  return [`/simaveh/ModelosVehiculo(${id})/FuentesEnergiaRecomendadas`, ...(params ? [params] : [])] as const;
};

export const getModelosVehiculoListFuentesEnergiaRecomendadasQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ModelosVehiculoListFuentesEnergiaRecomendadasParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getModelosVehiculoListFuentesEnergiaRecomendadasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>> = ({
    signal,
  }) => modelosVehiculoListFuentesEnergiaRecomendadas(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>,
    TError,
    TData
  >;
};

export type ModelosVehiculoListFuentesEnergiaRecomendadasQueryResult = NonNullable<
  Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>
>;
export type ModelosVehiculoListFuentesEnergiaRecomendadasQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get FuentesEnergiaRecomendadas from ModelosVehiculo */
export function injectModelosVehiculoListFuentesEnergiaRecomendadas<
  TData = Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?:
    | ModelosVehiculoListFuentesEnergiaRecomendadasParams
    | (() => ModelosVehiculoListFuentesEnergiaRecomendadasParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>, TError, TData>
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
    return getModelosVehiculoListFuentesEnergiaRecomendadasQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const modelosVehiculoGetGrupoModelo = (
  id: number,
  params?: ModelosVehiculoGetGrupoModeloParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<GrupoModelo>(
    {
      url: `/simaveh/ModelosVehiculo(${id})/GrupoModelo`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getModelosVehiculoGetGrupoModeloQueryKey = (id: number, params?: ModelosVehiculoGetGrupoModeloParams) => {
  return [`/simaveh/ModelosVehiculo(${id})/GrupoModelo`, ...(params ? [params] : [])] as const;
};

export const getModelosVehiculoGetGrupoModeloQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ModelosVehiculoGetGrupoModeloParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getModelosVehiculoGetGrupoModeloQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>> = ({ signal }) =>
    modelosVehiculoGetGrupoModelo(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>,
    TError,
    TData
  >;
};

export type ModelosVehiculoGetGrupoModeloQueryResult = NonNullable<
  Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>
>;
export type ModelosVehiculoGetGrupoModeloQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get GrupoModelo from ModelosVehiculo */
export function injectModelosVehiculoGetGrupoModelo<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: ModelosVehiculoGetGrupoModeloParams | (() => ModelosVehiculoGetGrupoModeloParams | undefined),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>, TError, TData>>;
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
    return getModelosVehiculoGetGrupoModeloQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const modelosVehiculoListPresionesNeumaticoRecomendadas = (
  id: number,
  params?: ModelosVehiculoListPresionesNeumaticoRecomendadasParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PresionNeumaticoCollectionResponseResponse>(
    {
      url: `/simaveh/ModelosVehiculo(${id})/PresionesNeumaticoRecomendadas`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getModelosVehiculoListPresionesNeumaticoRecomendadasQueryKey = (
  id: number,
  params?: ModelosVehiculoListPresionesNeumaticoRecomendadasParams,
) => {
  return [`/simaveh/ModelosVehiculo(${id})/PresionesNeumaticoRecomendadas`, ...(params ? [params] : [])] as const;
};

export const getModelosVehiculoListPresionesNeumaticoRecomendadasQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ModelosVehiculoListPresionesNeumaticoRecomendadasParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getModelosVehiculoListPresionesNeumaticoRecomendadasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>> = ({
    signal,
  }) => modelosVehiculoListPresionesNeumaticoRecomendadas(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
    TError,
    TData
  >;
};

export type ModelosVehiculoListPresionesNeumaticoRecomendadasQueryResult = NonNullable<
  Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>
>;
export type ModelosVehiculoListPresionesNeumaticoRecomendadasQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get PresionesNeumaticoRecomendadas from ModelosVehiculo */
export function injectModelosVehiculoListPresionesNeumaticoRecomendadas<
  TData = Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?:
    | ModelosVehiculoListPresionesNeumaticoRecomendadasParams
    | (() => ModelosVehiculoListPresionesNeumaticoRecomendadasParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<
            Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
            TError,
            TData
          >
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<
            Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
            TError,
            TData
          >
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
    return getModelosVehiculoListPresionesNeumaticoRecomendadasQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const modelosVehiculoListRepuestosRecomendados = (
  id: number,
  params?: ModelosVehiculoListRepuestosRecomendadosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<RepuestoCollectionResponseResponse>(
    {
      url: `/simaveh/ModelosVehiculo(${id})/RepuestosRecomendados`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getModelosVehiculoListRepuestosRecomendadosQueryKey = (
  id: number,
  params?: ModelosVehiculoListRepuestosRecomendadosParams,
) => {
  return [`/simaveh/ModelosVehiculo(${id})/RepuestosRecomendados`, ...(params ? [params] : [])] as const;
};

export const getModelosVehiculoListRepuestosRecomendadosQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ModelosVehiculoListRepuestosRecomendadosParams,
  options?: {
    query?: Partial<
      CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getModelosVehiculoListRepuestosRecomendadosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>> = ({ signal }) =>
    modelosVehiculoListRepuestosRecomendados(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>,
    TError,
    TData
  >;
};

export type ModelosVehiculoListRepuestosRecomendadosQueryResult = NonNullable<
  Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>
>;
export type ModelosVehiculoListRepuestosRecomendadosQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get RepuestosRecomendados from ModelosVehiculo */
export function injectModelosVehiculoListRepuestosRecomendados<
  TData = Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?:
    ModelosVehiculoListRepuestosRecomendadosParams | (() => ModelosVehiculoListRepuestosRecomendadosParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>, TError, TData>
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
    return getModelosVehiculoListRepuestosRecomendadosQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const modelosVehiculoGetTipoFuenteEnergia = (
  id: number,
  params?: ModelosVehiculoGetTipoFuenteEnergiaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoFuenteEnergia>(
    {
      url: `/simaveh/ModelosVehiculo(${id})/TipoFuenteEnergia`,
      method: 'GET',
      params: filterParams(params ?? {}, new Set<string>([])),
      signal,
    },
    options,
  );
};

export const getModelosVehiculoGetTipoFuenteEnergiaQueryKey = (
  id: number,
  params?: ModelosVehiculoGetTipoFuenteEnergiaParams,
) => {
  return [`/simaveh/ModelosVehiculo(${id})/TipoFuenteEnergia`, ...(params ? [params] : [])] as const;
};

export const getModelosVehiculoGetTipoFuenteEnergiaQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  http: HttpClient,
  id: number,
  params?: ModelosVehiculoGetTipoFuenteEnergiaParams,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getModelosVehiculoGetTipoFuenteEnergiaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>> = ({ signal }) =>
    modelosVehiculoGetTipoFuenteEnergia(id, params, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>,
    TError,
    TData
  >;
};

export type ModelosVehiculoGetTipoFuenteEnergiaQueryResult = NonNullable<
  Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>
>;
export type ModelosVehiculoGetTipoFuenteEnergiaQueryError = ErroresValidacion | void | ErrorResponse;

/** @summary Get TipoFuenteEnergia from ModelosVehiculo */
export function injectModelosVehiculoGetTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>,
  TError = ErroresValidacion | void | ErrorResponse,
>(
  id: number | (() => number),
  params?: ModelosVehiculoGetTipoFuenteEnergiaParams | (() => ModelosVehiculoGetTipoFuenteEnergiaParams | undefined),
  options?:
    | {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>, TError, TData>
        >;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<
          CreateQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>, TError, TData>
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
    return getModelosVehiculoGetTipoFuenteEnergiaQueryOptions(http, _id, _params, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const modelosVehiculoDeleteRef = (
  id: number,
  navigationProperty:
    'AceitesRecomendados' | 'FuentesEnergiaRecomendadas' | 'PresionesNeumaticoRecomendadas' | 'RepuestosRecomendados',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/ModelosVehiculo(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getModelosVehiculoDeleteRefMutationKey = () => ['modelosVehiculoDeleteRef'] as const;

export const getModelosVehiculoDeleteRefMutationOptions = <TError = void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof modelosVehiculoDeleteRef>>,
      TError,
      ModelosVehiculoDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof modelosVehiculoDeleteRef>>,
  TError,
  ModelosVehiculoDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getModelosVehiculoDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof modelosVehiculoDeleteRef>>,
    ModelosVehiculoDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return modelosVehiculoDeleteRef(id, navigationProperty, idRelacionado, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ModelosVehiculoDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof modelosVehiculoDeleteRef>>>;

export type ModelosVehiculoDeleteRefMutationError = void;
export type ModelosVehiculoDeleteRefMutationVariables = {
  id: number;
  navigationProperty:
    'AceitesRecomendados' | 'FuentesEnergiaRecomendadas' | 'PresionesNeumaticoRecomendadas' | 'RepuestosRecomendados';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de ModeloVehiculo. */
export const injectModelosVehiculoDeleteRef = <TError = void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof modelosVehiculoDeleteRef>>,
    TError,
    ModelosVehiculoDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof modelosVehiculoDeleteRef>>,
  TError,
  ModelosVehiculoDeleteRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const modelosVehiculoDeleteRefMutationOptions = getModelosVehiculoDeleteRefMutationOptions(http, options);

  return injectMutation(() => modelosVehiculoDeleteRefMutationOptions);
};
export const modelosVehiculoUpdateRef = (
  id: number,
  navigationProperty: 'Airbags' | 'GrupoModelo' | 'TipoFuenteEnergia',
  referenceUpdate: ReferenceUpdate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ModelosVehiculo(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getModelosVehiculoUpdateRefMutationKey = () => ['modelosVehiculoUpdateRef'] as const;

export const getModelosVehiculoUpdateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof modelosVehiculoUpdateRef>>,
      TError,
      ModelosVehiculoUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof modelosVehiculoUpdateRef>>,
  TError,
  ModelosVehiculoUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getModelosVehiculoUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof modelosVehiculoUpdateRef>>,
    ModelosVehiculoUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return modelosVehiculoUpdateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ModelosVehiculoUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof modelosVehiculoUpdateRef>>>;
export type ModelosVehiculoUpdateRefMutationBody = ReferenceUpdate;
export type ModelosVehiculoUpdateRefMutationError = ErroresValidacion | void;
export type ModelosVehiculoUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Airbags' | 'GrupoModelo' | 'TipoFuenteEnergia';
  data: ReferenceUpdate;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de ModeloVehiculo. */
export const injectModelosVehiculoUpdateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof modelosVehiculoUpdateRef>>,
    TError,
    ModelosVehiculoUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof modelosVehiculoUpdateRef>>,
  TError,
  ModelosVehiculoUpdateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const modelosVehiculoUpdateRefMutationOptions = getModelosVehiculoUpdateRefMutationOptions(http, options);

  return injectMutation(() => modelosVehiculoUpdateRefMutationOptions);
};
export const modelosVehiculoCreateRef = (
  id: number,
  navigationProperty:
    'AceitesRecomendados' | 'FuentesEnergiaRecomendadas' | 'PresionesNeumaticoRecomendadas' | 'RepuestosRecomendados',
  referenceCreate: ReferenceCreate,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ModelosVehiculo(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getModelosVehiculoCreateRefMutationKey = () => ['modelosVehiculoCreateRef'] as const;

export const getModelosVehiculoCreateRefMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof modelosVehiculoCreateRef>>,
      TError,
      ModelosVehiculoCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof modelosVehiculoCreateRef>>,
  TError,
  ModelosVehiculoCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getModelosVehiculoCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof modelosVehiculoCreateRef>>,
    ModelosVehiculoCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return modelosVehiculoCreateRef(id, navigationProperty, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type ModelosVehiculoCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof modelosVehiculoCreateRef>>>;
export type ModelosVehiculoCreateRefMutationBody = ReferenceCreate;
export type ModelosVehiculoCreateRefMutationError = ErroresValidacion | void;
export type ModelosVehiculoCreateRefMutationVariables = {
  id: number;
  navigationProperty:
    'AceitesRecomendados' | 'FuentesEnergiaRecomendadas' | 'PresionesNeumaticoRecomendadas' | 'RepuestosRecomendados';
  data: ReferenceCreate;
};

/** @summary Agrega una entidad existente a una coleccion de ModeloVehiculo. */
export const injectModelosVehiculoCreateRef = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof modelosVehiculoCreateRef>>,
    TError,
    ModelosVehiculoCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof modelosVehiculoCreateRef>>,
  TError,
  ModelosVehiculoCreateRefMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const modelosVehiculoCreateRefMutationOptions = getModelosVehiculoCreateRefMutationOptions(http, options);

  return injectMutation(() => modelosVehiculoCreateRefMutationOptions);
};
