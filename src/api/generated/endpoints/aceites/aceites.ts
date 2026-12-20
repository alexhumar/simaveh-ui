/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import { useMutation, useQuery } from '@tanstack/vue-query';
import type {
  DataTag,
  MutationFunction,
  QueryClient,
  QueryFunction,
  QueryKey,
  UseMutationOptions,
  UseMutationReturnType,
  UseQueryOptions,
  UseQueryReturnType,
} from '@tanstack/vue-query';

import { computed, toValue, unref } from 'vue';
import type { MaybeRefOrGetter } from 'vue';

import type {
  Aceite,
  AceiteCollectionResponseResponse,
  AceitesListRecomendacionesModeloVehiculoParams,
  ErrorResponse,
  ErroresValidacion,
  GetAceiteParams,
  ListAceiteParams,
  ModeloVehiculoCollectionResponseResponse,
  ReferenceCreate,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Aceites
 */
export const listAceite = (params?: MaybeRefOrGetter<ListAceiteParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<AceiteCollectionResponseResponse>({ url: `/simaveh/Aceites`, method: 'GET', params, signal });
};

export const getListAceiteQueryKey = (params?: MaybeRefOrGetter<ListAceiteParams>) => {
  const queryKey = ['simaveh', 'Aceites', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof listAceite>>, ErrorType<void | ErrorResponse>>;
};

export const getListAceiteQueryOptions = <
  TData = Awaited<ReturnType<typeof listAceite>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListAceiteParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listAceite>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListAceiteQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listAceite>>> = ({ signal }) => listAceite(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listAceite>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listAceite>>, TError> };
};

export type ListAceiteQueryResult = NonNullable<Awaited<ReturnType<typeof listAceite>>>;
export type ListAceiteQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Aceites */
export function useListAceite<TData = Awaited<ReturnType<typeof listAceite>>, TError = ErrorType<void | ErrorResponse>>(
  params?: MaybeRefOrGetter<ListAceiteParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listAceite>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listAceite>>, TError> } {
  const queryOptions = getListAceiteQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listAceite>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listAceite>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listAceite>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Aceites
 */
export const createAceite = (aceite: MaybeRefOrGetter<Aceite>, signal?: AbortSignal) => {
  aceite = toValue(aceite);

  return httpClient<Aceite>({
    url: `/simaveh/Aceites`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: aceite,
    signal,
  });
};

export const getCreateAceiteMutationKey = () => ['createAceite'] as const;

export const getCreateAceiteMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createAceite>>,
    TError,
    CreateAceiteMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof createAceite>>, TError, CreateAceiteMutationVariables, TContext> => {
  const mutationKey = getCreateAceiteMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createAceite>>, CreateAceiteMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createAceite(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateAceiteMutationResult = NonNullable<Awaited<ReturnType<typeof createAceite>>>;
export type CreateAceiteMutationBody = BodyType<Aceite>;
export type CreateAceiteMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateAceiteMutationVariables = { data: BodyType<Aceite> };

/** @summary Add new entity to Aceites */
export const useCreateAceite = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createAceite>>,
      TError,
      CreateAceiteMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof createAceite>>, TError, CreateAceiteMutationVariables, TContext> => {
  return useMutation(getCreateAceiteMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Aceites by key
 */
export const getAceite = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetAceiteParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Aceite>({ url: `/simaveh/Aceites(${id})`, method: 'GET', params, signal });
};

export const getGetAceiteQueryKey = (id: MaybeRefOrGetter<number>, params?: MaybeRefOrGetter<GetAceiteParams>) => {
  const queryKey = ['simaveh', 'Aceites(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getAceite>>, ErrorType<void | ErrorResponse>>;
};

export const getGetAceiteQueryOptions = <
  TData = Awaited<ReturnType<typeof getAceite>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetAceiteParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getAceite>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetAceiteQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getAceite>>> = ({ signal }) => getAceite(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getAceite>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getAceite>>, TError>;
  };
};

export type GetAceiteQueryResult = NonNullable<Awaited<ReturnType<typeof getAceite>>>;
export type GetAceiteQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Aceites by key */
export function useGetAceite<TData = Awaited<ReturnType<typeof getAceite>>, TError = ErrorType<void | ErrorResponse>>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetAceiteParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getAceite>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getAceite>>, TError> } {
  const queryOptions = getGetAceiteQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getAceite>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getAceite>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getAceite>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Aceite existente (todas sus propiedades).
 */
export const replaceAceite = (id: MaybeRefOrGetter<number>, aceite: MaybeRefOrGetter<Aceite>, signal?: AbortSignal) => {
  id = toValue(id);
  aceite = toValue(aceite);

  return httpClient<void>({
    url: `/simaveh/Aceites(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: aceite,
    signal,
  });
};

export const getReplaceAceiteMutationKey = () => ['replaceAceite'] as const;

export const getReplaceAceiteMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceAceite>>,
    TError,
    ReplaceAceiteMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof replaceAceite>>, TError, ReplaceAceiteMutationVariables, TContext> => {
  const mutationKey = getReplaceAceiteMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceAceite>>, ReplaceAceiteMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceAceite(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceAceiteMutationResult = NonNullable<Awaited<ReturnType<typeof replaceAceite>>>;
export type ReplaceAceiteMutationBody = BodyType<Aceite>;
export type ReplaceAceiteMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceAceiteMutationVariables = { id: number; data: BodyType<Aceite> };

/** @summary Reemplaza un/a Aceite existente (todas sus propiedades). */
export const useReplaceAceite = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceAceite>>,
      TError,
      ReplaceAceiteMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceAceite>>,
  TError,
  ReplaceAceiteMutationVariables,
  TContext
> => {
  return useMutation(getReplaceAceiteMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Aceites
 */
export const deleteAceite = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Aceites(${id})`, method: 'DELETE', signal });
};

export const getDeleteAceiteMutationKey = () => ['deleteAceite'] as const;

export const getDeleteAceiteMutationOptions = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteAceite>>,
    TError,
    DeleteAceiteMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof deleteAceite>>, TError, DeleteAceiteMutationVariables, TContext> => {
  const mutationKey = getDeleteAceiteMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteAceite>>, DeleteAceiteMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteAceite(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteAceiteMutationResult = NonNullable<Awaited<ReturnType<typeof deleteAceite>>>;

export type DeleteAceiteMutationError = ErrorType<void | ErrorResponse>;
export type DeleteAceiteMutationVariables = { id: number };

/** @summary Delete entity from Aceites */
export const useDeleteAceite = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteAceite>>,
      TError,
      DeleteAceiteMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof deleteAceite>>, TError, DeleteAceiteMutationVariables, TContext> => {
  return useMutation(getDeleteAceiteMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Aceites
 */
export const updateAceite = (id: MaybeRefOrGetter<number>, aceite: MaybeRefOrGetter<Aceite>, signal?: AbortSignal) => {
  id = toValue(id);
  aceite = toValue(aceite);

  return httpClient<void>({
    url: `/simaveh/Aceites(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: aceite,
    signal,
  });
};

export const getUpdateAceiteMutationKey = () => ['updateAceite'] as const;

export const getUpdateAceiteMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateAceite>>,
    TError,
    UpdateAceiteMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof updateAceite>>, TError, UpdateAceiteMutationVariables, TContext> => {
  const mutationKey = getUpdateAceiteMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateAceite>>, UpdateAceiteMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateAceite(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateAceiteMutationResult = NonNullable<Awaited<ReturnType<typeof updateAceite>>>;
export type UpdateAceiteMutationBody = BodyType<Aceite>;
export type UpdateAceiteMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateAceiteMutationVariables = { id: number; data: BodyType<Aceite> };

/** @summary Update entity in Aceites */
export const useUpdateAceite = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateAceite>>,
      TError,
      UpdateAceiteMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof updateAceite>>, TError, UpdateAceiteMutationVariables, TContext> => {
  return useMutation(getUpdateAceiteMutationOptions(options), queryClient);
};
/**
 * @summary Get RecomendacionesModeloVehiculo from Aceites
 */
export const aceitesListRecomendacionesModeloVehiculo = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<AceitesListRecomendacionesModeloVehiculoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<ModeloVehiculoCollectionResponseResponse>({
    url: `/simaveh/Aceites(${id})/RecomendacionesModeloVehiculo`,
    method: 'GET',
    params,
    signal,
  });
};

export const getAceitesListRecomendacionesModeloVehiculoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<AceitesListRecomendacionesModeloVehiculoParams>,
) => {
  const queryKey = [
    'simaveh',
    'Aceites(',
    id,
    ')',
    'RecomendacionesModeloVehiculo',
    ...(params ? [params] : []),
  ] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getAceitesListRecomendacionesModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<AceitesListRecomendacionesModeloVehiculoParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getAceitesListRecomendacionesModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>> = ({ signal }) =>
    aceitesListRecomendacionesModeloVehiculo(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>, TError>;
  };
};

export type AceitesListRecomendacionesModeloVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>
>;
export type AceitesListRecomendacionesModeloVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get RecomendacionesModeloVehiculo from Aceites */
export function useAceitesListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<AceitesListRecomendacionesModeloVehiculoParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>, TError>;
} {
  const queryOptions = getAceitesListRecomendacionesModeloVehiculoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<
      Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
      TError,
      TData
    >,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
    TError
  >;

  return query;
}

/**
 * @summary Quita una entidad relacionada de una coleccion de Aceite.
 */
export const aceitesDeleteRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'RecomendacionesModeloVehiculo'>,
  idRelacionado: MaybeRefOrGetter<string>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  idRelacionado = toValue(idRelacionado);

  return httpClient<void>({
    url: `/simaveh/Aceites(${id})/${navigationProperty}(${idRelacionado})/$ref`,
    method: 'DELETE',
    signal,
  });
};

export const getAceitesDeleteRefMutationKey = () => ['aceitesDeleteRef'] as const;

export const getAceitesDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof aceitesDeleteRef>>,
    TError,
    AceitesDeleteRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof aceitesDeleteRef>>,
  TError,
  AceitesDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getAceitesDeleteRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof aceitesDeleteRef>>,
    AceitesDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return aceitesDeleteRef(id, navigationProperty, idRelacionado);
  };

  return { mutationFn, ...mutationOptions };
};

export type AceitesDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof aceitesDeleteRef>>>;

export type AceitesDeleteRefMutationError = ErrorType<void>;
export type AceitesDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de Aceite. */
export const useAceitesDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof aceitesDeleteRef>>,
      TError,
      AceitesDeleteRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof aceitesDeleteRef>>,
  TError,
  AceitesDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getAceitesDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de Aceite.
 */
export const aceitesCreateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'RecomendacionesModeloVehiculo'>,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/Aceites(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getAceitesCreateRefMutationKey = () => ['aceitesCreateRef'] as const;

export const getAceitesCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof aceitesCreateRef>>,
    TError,
    AceitesCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof aceitesCreateRef>>,
  TError,
  AceitesCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getAceitesCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof aceitesCreateRef>>,
    AceitesCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return aceitesCreateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type AceitesCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof aceitesCreateRef>>>;
export type AceitesCreateRefMutationBody = BodyType<ReferenceCreate>;
export type AceitesCreateRefMutationError = ErrorType<void>;
export type AceitesCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Aceite. */
export const useAceitesCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof aceitesCreateRef>>,
      TError,
      AceitesCreateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof aceitesCreateRef>>,
  TError,
  AceitesCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getAceitesCreateRefMutationOptions(options), queryClient);
};
