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
  GetPiezaParams,
  ListPiezaParams,
  Pieza,
  PiezaCollectionResponseResponse,
  ReferenceUpdate,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Piezas
 */
export const listPieza = (params?: MaybeRefOrGetter<ListPiezaParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<PiezaCollectionResponseResponse>({ url: `/simaveh/Piezas`, method: 'GET', params, signal });
};

export const getListPiezaQueryKey = (params?: MaybeRefOrGetter<ListPiezaParams>) => {
  const queryKey = ['simaveh', 'Piezas', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof listPieza>>, ErrorType<void | ErrorResponse>>;
};

export const getListPiezaQueryOptions = <
  TData = Awaited<ReturnType<typeof listPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListPiezaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPieza>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListPiezaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listPieza>>> = ({ signal }) => listPieza(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listPieza>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listPieza>>, TError> };
};

export type ListPiezaQueryResult = NonNullable<Awaited<ReturnType<typeof listPieza>>>;
export type ListPiezaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Piezas */
export function useListPieza<TData = Awaited<ReturnType<typeof listPieza>>, TError = ErrorType<void | ErrorResponse>>(
  params?: MaybeRefOrGetter<ListPiezaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPieza>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listPieza>>, TError> } {
  const queryOptions = getListPiezaQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listPieza>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listPieza>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listPieza>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Piezas
 */
export const createPieza = (pieza: MaybeRefOrGetter<Pieza>, signal?: AbortSignal) => {
  pieza = toValue(pieza);

  return httpClient<Pieza>({
    url: `/simaveh/Piezas`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: pieza,
    signal,
  });
};

export const getCreatePiezaMutationKey = () => ['createPieza'] as const;

export const getCreatePiezaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createPieza>>,
    TError,
    CreatePiezaMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof createPieza>>, TError, CreatePiezaMutationVariables, TContext> => {
  const mutationKey = getCreatePiezaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createPieza>>, CreatePiezaMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createPieza(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreatePiezaMutationResult = NonNullable<Awaited<ReturnType<typeof createPieza>>>;
export type CreatePiezaMutationBody = BodyType<Pieza>;
export type CreatePiezaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreatePiezaMutationVariables = { data: BodyType<Pieza> };

/** @summary Add new entity to Piezas */
export const useCreatePieza = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createPieza>>,
      TError,
      CreatePiezaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof createPieza>>, TError, CreatePiezaMutationVariables, TContext> => {
  return useMutation(getCreatePiezaMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Piezas by key
 */
export const getPieza = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPiezaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Pieza>({ url: `/simaveh/Piezas(${id})`, method: 'GET', params, signal });
};

export const getGetPiezaQueryKey = (id: MaybeRefOrGetter<number>, params?: MaybeRefOrGetter<GetPiezaParams>) => {
  const queryKey = ['simaveh', 'Piezas(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getPieza>>, ErrorType<void | ErrorResponse>>;
};

export const getGetPiezaQueryOptions = <
  TData = Awaited<ReturnType<typeof getPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPiezaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPieza>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetPiezaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPieza>>> = ({ signal }) => getPieza(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getPieza>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPieza>>, TError>;
  };
};

export type GetPiezaQueryResult = NonNullable<Awaited<ReturnType<typeof getPieza>>>;
export type GetPiezaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Piezas by key */
export function useGetPieza<TData = Awaited<ReturnType<typeof getPieza>>, TError = ErrorType<void | ErrorResponse>>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPiezaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPieza>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPieza>>, TError> } {
  const queryOptions = getGetPiezaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getPieza>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPieza>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getPieza>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Pieza existente (todas sus propiedades).
 */
export const replacePieza = (id: MaybeRefOrGetter<number>, pieza: MaybeRefOrGetter<Pieza>, signal?: AbortSignal) => {
  id = toValue(id);
  pieza = toValue(pieza);

  return httpClient<void>({
    url: `/simaveh/Piezas(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: pieza,
    signal,
  });
};

export const getReplacePiezaMutationKey = () => ['replacePieza'] as const;

export const getReplacePiezaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replacePieza>>,
    TError,
    ReplacePiezaMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof replacePieza>>, TError, ReplacePiezaMutationVariables, TContext> => {
  const mutationKey = getReplacePiezaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replacePieza>>, ReplacePiezaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replacePieza(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplacePiezaMutationResult = NonNullable<Awaited<ReturnType<typeof replacePieza>>>;
export type ReplacePiezaMutationBody = BodyType<Pieza>;
export type ReplacePiezaMutationError = ErrorType<ErroresValidacion | void>;
export type ReplacePiezaMutationVariables = { id: number; data: BodyType<Pieza> };

/** @summary Reemplaza un/a Pieza existente (todas sus propiedades). */
export const useReplacePieza = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replacePieza>>,
      TError,
      ReplacePiezaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof replacePieza>>, TError, ReplacePiezaMutationVariables, TContext> => {
  return useMutation(getReplacePiezaMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Piezas
 */
export const deletePieza = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Piezas(${id})`, method: 'DELETE', signal });
};

export const getDeletePiezaMutationKey = () => ['deletePieza'] as const;

export const getDeletePiezaMutationOptions = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deletePieza>>,
    TError,
    DeletePiezaMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof deletePieza>>, TError, DeletePiezaMutationVariables, TContext> => {
  const mutationKey = getDeletePiezaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deletePieza>>, DeletePiezaMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deletePieza(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeletePiezaMutationResult = NonNullable<Awaited<ReturnType<typeof deletePieza>>>;

export type DeletePiezaMutationError = ErrorType<void | ErrorResponse>;
export type DeletePiezaMutationVariables = { id: number };

/** @summary Delete entity from Piezas */
export const useDeletePieza = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deletePieza>>,
      TError,
      DeletePiezaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof deletePieza>>, TError, DeletePiezaMutationVariables, TContext> => {
  return useMutation(getDeletePiezaMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Piezas
 */
export const updatePieza = (id: MaybeRefOrGetter<number>, pieza: MaybeRefOrGetter<Pieza>, signal?: AbortSignal) => {
  id = toValue(id);
  pieza = toValue(pieza);

  return httpClient<void>({
    url: `/simaveh/Piezas(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: pieza,
    signal,
  });
};

export const getUpdatePiezaMutationKey = () => ['updatePieza'] as const;

export const getUpdatePiezaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updatePieza>>,
    TError,
    UpdatePiezaMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof updatePieza>>, TError, UpdatePiezaMutationVariables, TContext> => {
  const mutationKey = getUpdatePiezaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updatePieza>>, UpdatePiezaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updatePieza(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdatePiezaMutationResult = NonNullable<Awaited<ReturnType<typeof updatePieza>>>;
export type UpdatePiezaMutationBody = BodyType<Pieza>;
export type UpdatePiezaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdatePiezaMutationVariables = { id: number; data: BodyType<Pieza> };

/** @summary Update entity in Piezas */
export const useUpdatePieza = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updatePieza>>,
      TError,
      UpdatePiezaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof updatePieza>>, TError, UpdatePiezaMutationVariables, TContext> => {
  return useMutation(getUpdatePiezaMutationOptions(options), queryClient);
};
/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Pieza.
 */
export const piezasUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'UbicacionPieza'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/Piezas(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getPiezasUpdateRefMutationKey = () => ['piezasUpdateRef'] as const;

export const getPiezasUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof piezasUpdateRef>>,
    TError,
    PiezasUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof piezasUpdateRef>>,
  TError,
  PiezasUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPiezasUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof piezasUpdateRef>>, PiezasUpdateRefMutationVariables> = (
    props,
  ) => {
    const { id, navigationProperty, data } = props ?? {};

    return piezasUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PiezasUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof piezasUpdateRef>>>;
export type PiezasUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type PiezasUpdateRefMutationError = ErrorType<void>;
export type PiezasUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'UbicacionPieza';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Pieza. */
export const usePiezasUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof piezasUpdateRef>>,
      TError,
      PiezasUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof piezasUpdateRef>>,
  TError,
  PiezasUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getPiezasUpdateRefMutationOptions(options), queryClient);
};
