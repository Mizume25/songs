/**
 * @fileoverview Hooks de canciones, uno por operación de SongApi.
 *
 * Lectura   → { data, isPending, isFetching, isSuccess, isError, error, refetch }
 * Escritura → { mutate, mutateAsync, data, isPending, isSuccess, isError, error, reset }
 */
import { createMutationHook, createQueryHook } from './create-hooks'
import { SongApi, type NewSong } from '../services/song-api'
import type { EditSong, Song } from '../types/definitions'

/** Claves de caché centralizadas */
export const songKeys = {
  all: ['songs'] as const,
  detail: (id: string) => ['songs', id] as const,
}




/** index → lista de canciones */
export const useSongList = createQueryHook(
  () => songKeys.all,
  (signal) => SongApi.index(signal),
)

/** edit → una canción por id */
export const useSongGet = createQueryHook(
  (id: string) => songKeys.detail(id),
  (id, signal) => SongApi.edit(id, signal),
)

/** create → crea y la añade a la lista */
export const useSongPost = createMutationHook(
  (song: NewSong) => SongApi.create(song),
  (client, created) => {
    client.setQueryData<Song[]>(songKeys.all, (old = []) => [...old, created])
  },
)

/** update → edita y la reemplaza en la lista y en su detalle */
export const useSongPut = createMutationHook(
  ({ id, changes }: { id: string; changes: EditSong }) => SongApi.update(id, changes),
  (client, updated) => {
    client.setQueryData<Song[]>(songKeys.all, (old = []) =>
      old.map((s) => (s.id === updated.id ? updated : s)),
    )
    client.setQueryData(songKeys.detail(updated.id), updated)
  },
)

/** toggleLike → invierte el like y lo refleja en la lista */
export const useSongToggleLike = createMutationHook(
  (id: string) => SongApi.toggleLike(id),
  (client, _, id) => {
    client.setQueryData<Song[]>(songKeys.all, (old = []) =>
      old.map((s) => (s.id === id ? { ...s, like: !s.like } : s)),
    )
  },
)

/** delete → borra y la quita de la lista */
export const useSongDelete = createMutationHook(
  (id: string) => SongApi.delete(id),
  (client, _, id) => {
    client.setQueryData<Song[]>(songKeys.all, (old = []) => old.filter((s) => s.id !== id))
    client.removeQueries({ queryKey: songKeys.detail(id) })
  },
)
