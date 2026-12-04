/**
 * @fileoverview Endpoints de canciones (index, edit, create, update, delete)
 */
import { request } from './api'
import type { Song, EditSong } from '../types/definitions'

/** Datos necesarios para crear una canción (el id lo pone el backend) */
export type NewSong = Omit<Song, 'id' | 'cover_url'> & { cover_url?: string | null }

export const SongApi = {
  /** GET /api/index → todas las canciones */
  index: (signal?: AbortSignal) =>
    request<Song[]>('GET', '/index', { signal }),

  /** GET /api/songs/:id → una canción (para editarla) */
  edit: (id: string, signal?: AbortSignal) =>
    request<Song>('GET', `/songs/${id}`, { signal }),

  /** POST /api/songs → crea una canción */
  create: (song: NewSong) =>
    request<Song>('POST', '/songs', { body: song }),

  /** PATCH /api/songs/:id → actualiza solo los campos enviados */
  update: (id: string, changes: EditSong) =>
    request<Song>('PATCH', `/songs/${id}`, { body: changes }),

  /** PATCH /api/songs/:id/like → invierte el like de una canción */
  toggleLike: (id: string) =>
    request<void>('PATCH', `/songs/${id}/like`),

  /** DELETE /api/songs/:id → borra una canción */
  delete: (id: string) =>
    request<void>('DELETE', `/songs/${id}`),
}


