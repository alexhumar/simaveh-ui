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
  ErrorResponse,
  ErroresValidacion,
  GetProvinciaParams,
  ListProvinciaParams,
  Pais,
  PartidoCollectionResponseResponse,
  Provincia,
  ProvinciaCollectionResponseResponse,
  ProvinciasGetPaisParams,
  ProvinciasListPartidosParams,
  ReferenceCreate,
  ReferenceUpdate,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Provincias
 */
export const listProvincia = (params?: MaybeRefOrGetter<ListProvinciaParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<ProvinciaCollectionResponseResponse>({ url: `/simaveh/Provincias`, method: 'GET', params, signal });
};

export const getListProvinciaQueryKey = (params?: MaybeRefOrGetter<ListProvinciaParams>) => {
  const queryKey = ['simaveh', 'Provincias', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listProvincia>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListProvinciaQueryOptions = <
  TData = Awaited<ReturnType<typeof listProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListProvinciaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listProvincia>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListProvinciaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listProvincia>>> = ({ signal }) =>
    listProvincia(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listProvincia>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listProvincia>>, TError> };
};

export type ListProvinciaQueryResult = NonNullable<Awaited<ReturnType<typeof listProvincia>>>;
export type ListProvinciaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Provincias */
export function useListProvincia<
  TData = Awaited<ReturnType<typeof listProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListProvinciaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listProvincia>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listProvincia>>, TError>;
} {
  const queryOptions = getListProvinciaQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listProvincia>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listProvincia>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listProvincia>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Provincias
 */
export const createProvincia = (provincia: MaybeRefOrGetter<Provincia>, signal?: AbortSignal) => {
  provincia = toValue(provincia);

  return httpClient<Provincia>({
    url: `/simaveh/Provincias`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: provincia,
    signal,
  });
};

export const getCreateProvinciaMutationKey = () => ['createProvincia'] as const;

export const getCreateProvinciaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createProvincia>>,
    TError,
    CreateProvinciaMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createProvincia>>,
  TError,
  CreateProvinciaMutationVariables,
  TContext
> => {
  const mutationKey = getCreateProvinciaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createProvincia>>, CreateProvinciaMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createProvincia(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateProvinciaMutationResult = NonNullable<Awaited<ReturnType<typeof createProvincia>>>;
export type CreateProvinciaMutationBody = BodyType<Provincia>;
export type CreateProvinciaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateProvinciaMutationVariables = { data: BodyType<Provincia> };

/** @summary Add new entity to Provincias */
export const useCreateProvincia = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createProvincia>>,
      TError,
      CreateProvinciaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createProvincia>>,
  TError,
  CreateProvinciaMutationVariables,
  TContext
> => {
  return useMutation(getCreateProvinciaMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Provincias by key
 */
export const getProvincia = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetProvinciaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Provincia>({ url: `/simaveh/Provincias(${id})`, method: 'GET', params, signal });
};

export const getGetProvinciaQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetProvinciaParams>,
) => {
  const queryKey = ['simaveh', 'Provincias(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getProvincia>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetProvinciaQueryOptions = <
  TData = Awaited<ReturnType<typeof getProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetProvinciaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getProvincia>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetProvinciaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getProvincia>>> = ({ signal }) =>
    getProvincia(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getProvincia>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getProvincia>>, TError>;
  };
};

export type GetProvinciaQueryResult = NonNullable<Awaited<ReturnType<typeof getProvincia>>>;
export type GetProvinciaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Provincias by key */
export function useGetProvincia<
  TData = Awaited<ReturnType<typeof getProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetProvinciaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getProvincia>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getProvincia>>, TError>;
} {
  const queryOptions = getGetProvinciaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getProvincia>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getProvincia>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getProvincia>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Provincia existente (todas sus propiedades).
 */
export const replaceProvincia = (
  id: MaybeRefOrGetter<number>,
  provincia: MaybeRefOrGetter<Provincia>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  provincia = toValue(provincia);

  return httpClient<void>({
    url: `/simaveh/Provincias(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: provincia,
    signal,
  });
};

export const getReplaceProvinciaMutationKey = () => ['replaceProvincia'] as const;

export const getReplaceProvinciaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceProvincia>>,
    TError,
    ReplaceProvinciaMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceProvincia>>,
  TError,
  ReplaceProvinciaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceProvinciaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceProvincia>>,
    ReplaceProvinciaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceProvincia(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceProvinciaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceProvincia>>>;
export type ReplaceProvinciaMutationBody = BodyType<Provincia>;
export type ReplaceProvinciaMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceProvinciaMutationVariables = { id: number; data: BodyType<Provincia> };

/** @summary Reemplaza un/a Provincia existente (todas sus propiedades). */
export const useReplaceProvincia = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceProvincia>>,
      TError,
      ReplaceProvinciaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceProvincia>>,
  TError,
  ReplaceProvinciaMutationVariables,
  TContext
> => {
  return useMutation(getReplaceProvinciaMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Provincias
 */
export const deleteProvincia = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Provincias(${id})`, method: 'DELETE', signal });
};

export const getDeleteProvinciaMutationKey = () => ['deleteProvincia'] as const;

export const getDeleteProvinciaMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteProvincia>>,
    TError,
    DeleteProvinciaMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteProvincia>>,
  TError,
  DeleteProvinciaMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteProvinciaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteProvincia>>, DeleteProvinciaMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteProvincia(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteProvinciaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteProvincia>>>;

export type DeleteProvinciaMutationError = ErrorType<void | ErrorResponse>;
export type DeleteProvinciaMutationVariables = { id: number };

/** @summary Delete entity from Provincias */
export const useDeleteProvincia = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteProvincia>>,
      TError,
      DeleteProvinciaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteProvincia>>,
  TError,
  DeleteProvinciaMutationVariables,
  TContext
> => {
  return useMutation(getDeleteProvinciaMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Provincias
 */
export const updateProvincia = (
  id: MaybeRefOrGetter<number>,
  provincia: MaybeRefOrGetter<Provincia>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  provincia = toValue(provincia);

  return httpClient<void>({
    url: `/simaveh/Provincias(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: provincia,
    signal,
  });
};

export const getUpdateProvinciaMutationKey = () => ['updateProvincia'] as const;

export const getUpdateProvinciaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateProvincia>>,
    TError,
    UpdateProvinciaMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateProvincia>>,
  TError,
  UpdateProvinciaMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateProvinciaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateProvincia>>, UpdateProvinciaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateProvincia(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateProvinciaMutationResult = NonNullable<Awaited<ReturnType<typeof updateProvincia>>>;
export type UpdateProvinciaMutationBody = BodyType<Provincia>;
export type UpdateProvinciaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateProvinciaMutationVariables = { id: number; data: BodyType<Provincia> };

/** @summary Update entity in Provincias */
export const useUpdateProvincia = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateProvincia>>,
      TError,
      UpdateProvinciaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateProvincia>>,
  TError,
  UpdateProvinciaMutationVariables,
  TContext
> => {
  return useMutation(getUpdateProvinciaMutationOptions(options), queryClient);
};
/**
 * @summary Get Pais from Provincias
 */
export const provinciasGetPais = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ProvinciasGetPaisParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Pais>({ url: `/simaveh/Provincias(${id})/Pais`, method: 'GET', params, signal });
};

export const getProvinciasGetPaisQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ProvinciasGetPaisParams>,
) => {
  const queryKey = ['simaveh', 'Provincias(', id, ')', 'Pais', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof provinciasGetPais>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getProvinciasGetPaisQueryOptions = <
  TData = Awaited<ReturnType<typeof provinciasGetPais>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ProvinciasGetPaisParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof provinciasGetPais>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getProvinciasGetPaisQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof provinciasGetPais>>> = ({ signal }) =>
    provinciasGetPais(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof provinciasGetPais>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof provinciasGetPais>>, TError>;
  };
};

export type ProvinciasGetPaisQueryResult = NonNullable<Awaited<ReturnType<typeof provinciasGetPais>>>;
export type ProvinciasGetPaisQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Pais from Provincias */
export function useProvinciasGetPais<
  TData = Awaited<ReturnType<typeof provinciasGetPais>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ProvinciasGetPaisParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof provinciasGetPais>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof provinciasGetPais>>, TError>;
} {
  const queryOptions = getProvinciasGetPaisQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof provinciasGetPais>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof provinciasGetPais>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof provinciasGetPais>>,
    TError
  >;

  return query;
}

/**
 * @summary Get Partidos from Provincias
 */
export const provinciasListPartidos = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ProvinciasListPartidosParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<PartidoCollectionResponseResponse>({
    url: `/simaveh/Provincias(${id})/Partidos`,
    method: 'GET',
    params,
    signal,
  });
};

export const getProvinciasListPartidosQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ProvinciasListPartidosParams>,
) => {
  const queryKey = ['simaveh', 'Provincias(', id, ')', 'Partidos', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof provinciasListPartidos>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getProvinciasListPartidosQueryOptions = <
  TData = Awaited<ReturnType<typeof provinciasListPartidos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ProvinciasListPartidosParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof provinciasListPartidos>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getProvinciasListPartidosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof provinciasListPartidos>>> = ({ signal }) =>
    provinciasListPartidos(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof provinciasListPartidos>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof provinciasListPartidos>>, TError>;
  };
};

export type ProvinciasListPartidosQueryResult = NonNullable<Awaited<ReturnType<typeof provinciasListPartidos>>>;
export type ProvinciasListPartidosQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Partidos from Provincias */
export function useProvinciasListPartidos<
  TData = Awaited<ReturnType<typeof provinciasListPartidos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ProvinciasListPartidosParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof provinciasListPartidos>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof provinciasListPartidos>>, TError>;
} {
  const queryOptions = getProvinciasListPartidosQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof provinciasListPartidos>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof provinciasListPartidos>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof provinciasListPartidos>>,
    TError
  >;

  return query;
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Provincia.
 */
export const provinciasUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Pais'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/Provincias(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getProvinciasUpdateRefMutationKey = () => ['provinciasUpdateRef'] as const;

export const getProvinciasUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof provinciasUpdateRef>>,
    TError,
    ProvinciasUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof provinciasUpdateRef>>,
  TError,
  ProvinciasUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getProvinciasUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof provinciasUpdateRef>>,
    ProvinciasUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return provinciasUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ProvinciasUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof provinciasUpdateRef>>>;
export type ProvinciasUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type ProvinciasUpdateRefMutationError = ErrorType<void>;
export type ProvinciasUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Pais';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Provincia. */
export const useProvinciasUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof provinciasUpdateRef>>,
      TError,
      ProvinciasUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof provinciasUpdateRef>>,
  TError,
  ProvinciasUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getProvinciasUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de Provincia.
 */
export const provinciasCreateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Partidos'>,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/Provincias(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getProvinciasCreateRefMutationKey = () => ['provinciasCreateRef'] as const;

export const getProvinciasCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof provinciasCreateRef>>,
    TError,
    ProvinciasCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof provinciasCreateRef>>,
  TError,
  ProvinciasCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getProvinciasCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof provinciasCreateRef>>,
    ProvinciasCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return provinciasCreateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ProvinciasCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof provinciasCreateRef>>>;
export type ProvinciasCreateRefMutationBody = BodyType<ReferenceCreate>;
export type ProvinciasCreateRefMutationError = ErrorType<void>;
export type ProvinciasCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Partidos';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Provincia. */
export const useProvinciasCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof provinciasCreateRef>>,
      TError,
      ProvinciasCreateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof provinciasCreateRef>>,
  TError,
  ProvinciasCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getProvinciasCreateRefMutationOptions(options), queryClient);
};
