/**
 * @fileoverview Meta función de fetch: todas las llamadas HTTP pasan por aquí
 */

/**
 * En desarrollo Vite redirige /api → http://localhost:3000.
 * En producción, si el frontend y la API están en dominios distintos,
 * define VITE_API_URL (p. ej. https://mi-api.onrender.com/api) al hacer el build.
 */
const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

type RequestOptions = {
  body?: unknown
  signal?: AbortSignal
}

/** Error HTTP con el status para poder distinguir 404, 500, etc. */
export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/**
 * Hace la petición, serializa el body, lanza ApiError si no es 2xx
 * y devuelve el JSON (o undefined si la respuesta viene vacía, p. ej. 204).
 */
export async function request<T>(
  method: HttpMethod,
  path: string,
  { body, signal }: RequestOptions = {},
): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    signal,
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  const text = await res.text()

  // Si llega HTML en vez de JSON, la petición no está llegando a Express
  const isJson = res.headers.get('content-type')?.includes('application/json')
  if (text && !isJson) {
    throw new ApiError(
      res.status,
      `${method} ${BASE_URL}${path} no devolvió JSON (status ${res.status}). ¿Está el backend accesible en ${BASE_URL}?`,
    )
  }

  const data = text ? JSON.parse(text) : undefined

  if (!res.ok) {
    const message = data?.error ?? `Error ${res.status} en ${method} ${path}`
    throw new ApiError(res.status, message)
  }

  return data as T
}
