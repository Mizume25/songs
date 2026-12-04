/**
 * @fileoverview Fábricas de hooks: convierten una función de la API en un hook
 * que siempre devuelve las mismas variables de control.
 */
import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
  type QueryKey,
} from '@tanstack/react-query'

/** Lo que devuelve SIEMPRE un hook de lectura */
export type QueryControl<TData> = {
  data: TData | undefined
  isPending: boolean
  isFetching: boolean
  isSuccess: boolean
  isError: boolean
  error: Error | null
  refetch: () => void
}

/** Lo que devuelve SIEMPRE un hook de escritura */
export type MutationControl<TVars, TData> = {
  mutate: (vars: TVars) => void
  mutateAsync: (vars: TVars) => Promise<TData>
  data: TData | undefined
  isPending: boolean
  isSuccess: boolean
  isError: boolean
  error: Error | null
  reset: () => void
}

/**
 * Crea un hook de lectura (GET).
 * @param key     clave de caché a partir de los argumentos
 * @param fetcher llamada a la API; recibe los argumentos y el AbortSignal
 */
export function createQueryHook<TArgs extends unknown[], TData>(
  key: (...args: TArgs) => QueryKey,
  fetcher: (...args: [...TArgs, AbortSignal]) => Promise<TData>,
) {
  return (...args: TArgs): QueryControl<TData> => {
    const q = useQuery({
      queryKey: key(...args),
      queryFn: ({ signal }) => fetcher(...args, signal),
    })

    return {
      data: q.data,
      isPending: q.isPending,
      isFetching: q.isFetching,
      isSuccess: q.isSuccess,
      isError: q.isError,
      error: q.error,
      refetch: q.refetch,
    }
  }
}

/**
 * Crea un hook de escritura (POST / PATCH / DELETE).
 * @param mutationFn llamada a la API
 * @param onSuccess  qué hacer con la caché cuando sale bien
 */
export function createMutationHook<TVars, TData>(
  mutationFn: (vars: TVars) => Promise<TData>,
  onSuccess?: (client: QueryClient, data: TData, vars: TVars) => void,
) {
  return (): MutationControl<TVars, TData> => {
    const client = useQueryClient()
    const m = useMutation({
      mutationFn,
      onSuccess: (data, vars) => onSuccess?.(client, data, vars),
    })

    return {
      mutate: m.mutate,
      mutateAsync: m.mutateAsync,
      data: m.data,
      isPending: m.isPending,
      isSuccess: m.isSuccess,
      isError: m.isError,
      error: m.error,
      reset: m.reset,
    }
  }
}
