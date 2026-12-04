/**
 * @fileoverview Meta función de fetch: todas las llamadas HTTP pasan por aquí
 */

/** Vite redirige /api → http://localhost:3000 */
const BASE_URL = '/api'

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
  const data = text ? JSON.parse(text) : undefined

  if (!res.ok) {
    const message = data?.error ?? `Error ${res.status} en ${method} ${path}`
    throw new ApiError(res.status, message)
  }

  return data as T
}
