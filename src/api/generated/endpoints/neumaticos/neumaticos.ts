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
  GetNeumaticoParams,
  ListNeumaticoParams,
  Marca,
  Neumatico,
  NeumaticoCollectionResponseResponse,
  NeumaticosGetMarcaParams,
  ReferenceUpdate,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Neumaticos
 */
export const listNeumatico = (params?: MaybeRefOrGetter<ListNeumaticoParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<NeumaticoCollectionResponseResponse>({ url: `/simaveh/Neumaticos`, method: 'GET', params, signal });
};

export const getListNeumaticoQueryKey = (params?: MaybeRefOrGetter<ListNeumaticoParams>) => {
  const queryKey = ['simaveh', 'Neumaticos', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listNeumatico>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListNeumaticoQueryOptions = <
  TData = Awaited<ReturnType<typeof listNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListNeumaticoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listNeumatico>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListNeumaticoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listNeumatico>>> = ({ signal }) =>
    listNeumatico(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listNeumatico>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listNeumatico>>, TError> };
};

export type ListNeumaticoQueryResult = NonNullable<Awaited<ReturnType<typeof listNeumatico>>>;
export type ListNeumaticoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Neumaticos */
export function useListNeumatico<
  TData = Awaited<ReturnType<typeof listNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListNeumaticoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listNeumatico>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listNeumatico>>, TError>;
} {
  const queryOptions = getListNeumaticoQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listNeumatico>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listNeumatico>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listNeumatico>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Neumaticos
 */
export const createNeumatico = (neumatico: MaybeRefOrGetter<Neumatico>, signal?: AbortSignal) => {
  neumatico = toValue(neumatico);

  return httpClient<Neumatico>({
    url: `/simaveh/Neumaticos`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: neumatico,
    signal,
  });
};

export const getCreateNeumaticoMutationKey = () => ['createNeumatico'] as const;

export const getCreateNeumaticoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createNeumatico>>,
    TError,
    CreateNeumaticoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createNeumatico>>,
  TError,
  CreateNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateNeumaticoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createNeumatico>>, CreateNeumaticoMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createNeumatico(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof createNeumatico>>>;
export type CreateNeumaticoMutationBody = BodyType<Neumatico>;
export type CreateNeumaticoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateNeumaticoMutationVariables = { data: BodyType<Neumatico> };

/** @summary Add new entity to Neumaticos */
export const useCreateNeumatico = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createNeumatico>>,
      TError,
      CreateNeumaticoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createNeumatico>>,
  TError,
  CreateNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getCreateNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Neumaticos by key
 */
export const getNeumatico = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetNeumaticoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Neumatico>({ url: `/simaveh/Neumaticos(${id})`, method: 'GET', params, signal });
};

export const getGetNeumaticoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetNeumaticoParams>,
) => {
  const queryKey = ['simaveh', 'Neumaticos(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getNeumatico>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetNeumaticoQueryOptions = <
  TData = Awaited<ReturnType<typeof getNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetNeumaticoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getNeumatico>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetNeumaticoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getNeumatico>>> = ({ signal }) =>
    getNeumatico(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getNeumatico>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getNeumatico>>, TError>;
  };
};

export type GetNeumaticoQueryResult = NonNullable<Awaited<ReturnType<typeof getNeumatico>>>;
export type GetNeumaticoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Neumaticos by key */
export function useGetNeumatico<
  TData = Awaited<ReturnType<typeof getNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetNeumaticoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getNeumatico>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getNeumatico>>, TError>;
} {
  const queryOptions = getGetNeumaticoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getNeumatico>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getNeumatico>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getNeumatico>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Neumatico existente (todas sus propiedades).
 */
export const replaceNeumatico = (
  id: MaybeRefOrGetter<number>,
  neumatico: MaybeRefOrGetter<Neumatico>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  neumatico = toValue(neumatico);

  return httpClient<void>({
    url: `/simaveh/Neumaticos(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: neumatico,
    signal,
  });
};

export const getReplaceNeumaticoMutationKey = () => ['replaceNeumatico'] as const;

export const getReplaceNeumaticoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceNeumatico>>,
    TError,
    ReplaceNeumaticoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceNeumatico>>,
  TError,
  ReplaceNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceNeumaticoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceNeumatico>>,
    ReplaceNeumaticoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceNeumatico(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceNeumatico>>>;
export type ReplaceNeumaticoMutationBody = BodyType<Neumatico>;
export type ReplaceNeumaticoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceNeumaticoMutationVariables = { id: number; data: BodyType<Neumatico> };

/** @summary Reemplaza un/a Neumatico existente (todas sus propiedades). */
export const useReplaceNeumatico = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceNeumatico>>,
      TError,
      ReplaceNeumaticoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceNeumatico>>,
  TError,
  ReplaceNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getReplaceNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Neumaticos
 */
export const deleteNeumatico = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Neumaticos(${id})`, method: 'DELETE', signal });
};

export const getDeleteNeumaticoMutationKey = () => ['deleteNeumatico'] as const;

export const getDeleteNeumaticoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteNeumatico>>,
    TError,
    DeleteNeumaticoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteNeumatico>>,
  TError,
  DeleteNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteNeumaticoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteNeumatico>>, DeleteNeumaticoMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteNeumatico(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteNeumatico>>>;

export type DeleteNeumaticoMutationError = ErrorType<void | ErrorResponse>;
export type DeleteNeumaticoMutationVariables = { id: number };

/** @summary Delete entity from Neumaticos */
export const useDeleteNeumatico = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteNeumatico>>,
      TError,
      DeleteNeumaticoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteNeumatico>>,
  TError,
  DeleteNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getDeleteNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Neumaticos
 */
export const updateNeumatico = (
  id: MaybeRefOrGetter<number>,
  neumatico: MaybeRefOrGetter<Neumatico>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  neumatico = toValue(neumatico);

  return httpClient<void>({
    url: `/simaveh/Neumaticos(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: neumatico,
    signal,
  });
};

export const getUpdateNeumaticoMutationKey = () => ['updateNeumatico'] as const;

export const getUpdateNeumaticoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateNeumatico>>,
    TError,
    UpdateNeumaticoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateNeumatico>>,
  TError,
  UpdateNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateNeumaticoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateNeumatico>>, UpdateNeumaticoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateNeumatico(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof updateNeumatico>>>;
export type UpdateNeumaticoMutationBody = BodyType<Neumatico>;
export type UpdateNeumaticoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateNeumaticoMutationVariables = { id: number; data: BodyType<Neumatico> };

/** @summary Update entity in Neumaticos */
export const useUpdateNeumatico = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateNeumatico>>,
      TError,
      UpdateNeumaticoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateNeumatico>>,
  TError,
  UpdateNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getUpdateNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Get Marca from Neumaticos
 */
export const neumaticosGetMarca = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<NeumaticosGetMarcaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Marca>({ url: `/simaveh/Neumaticos(${id})/Marca`, method: 'GET', params, signal });
};

export const getNeumaticosGetMarcaQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<NeumaticosGetMarcaParams>,
) => {
  const queryKey = ['simaveh', 'Neumaticos(', id, ')', 'Marca', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof neumaticosGetMarca>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getNeumaticosGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof neumaticosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<NeumaticosGetMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof neumaticosGetMarca>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getNeumaticosGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof neumaticosGetMarca>>> = ({ signal }) =>
    neumaticosGetMarca(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof neumaticosGetMarca>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof neumaticosGetMarca>>, TError>;
  };
};

export type NeumaticosGetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof neumaticosGetMarca>>>;
export type NeumaticosGetMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Marca from Neumaticos */
export function useNeumaticosGetMarca<
  TData = Awaited<ReturnType<typeof neumaticosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<NeumaticosGetMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof neumaticosGetMarca>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof neumaticosGetMarca>>, TError>;
} {
  const queryOptions = getNeumaticosGetMarcaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof neumaticosGetMarca>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof neumaticosGetMarca>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof neumaticosGetMarca>>,
    TError
  >;

  return query;
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Neumatico.
 */
export const neumaticosUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Marca'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/Neumaticos(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getNeumaticosUpdateRefMutationKey = () => ['neumaticosUpdateRef'] as const;

export const getNeumaticosUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof neumaticosUpdateRef>>,
    TError,
    NeumaticosUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof neumaticosUpdateRef>>,
  TError,
  NeumaticosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getNeumaticosUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof neumaticosUpdateRef>>,
    NeumaticosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return neumaticosUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type NeumaticosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof neumaticosUpdateRef>>>;
export type NeumaticosUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type NeumaticosUpdateRefMutationError = ErrorType<void>;
export type NeumaticosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Marca';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Neumatico. */
export const useNeumaticosUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof neumaticosUpdateRef>>,
      TError,
      NeumaticosUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof neumaticosUpdateRef>>,
  TError,
  NeumaticosUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getNeumaticosUpdateRefMutationOptions(options), queryClient);
};
