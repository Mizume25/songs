import type { Song } from '../types/definitions'
import { HeartOff, HeartIcon } from 'lucide-react'
import { useSongToggleLike } from '../hooks/use-songs'

interface SongCardProps {
    song: Song
}

function SongCard({ song }: SongCardProps) {
    const { mutate: toggleLike, isPending } = useSongToggleLike()

    return (
        <article className="flex flex-col gap-3 rounded-xl border border-gray-700 bg-zinc-900 p-4 shadow-sm">

            <header className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold text-zinc-100">
                        {song.name}
                    </h3>
                    <p className="truncate text-sm text-zinc-400">
                        {song.author}
                    </p>
                </div>

                <div className='flex flex-col items-center justify-end'>

                    <div className="w-20 h-20 rounded-full cursor-pointer animate-spin-slow [animation-play-state:paused] hover:[animation-play-state:running] active:[animation-play-state:running]">
                        <img src={song.cover_url} alt={song.name} className='rounded-full' />
                    </div>
                    <button
                    type="button"
                    onClick={() => toggleLike(song.id)}
                    disabled={isPending}
                    aria-label={song.like ? 'Quitar me gusta' : 'Me gusta'}
                    className="grid place-items-center w-10 h-10 rounded-full cursor-pointer hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-wait"
                >
                    {song.like
                        ? <HeartIcon className="w-5 h-5 text-red-500 fill-red-500" />
                        : <HeartOff className="w-5 h-5 text-zinc-600" />}
                </button>
                </div>
            </header>

            <span className="w-fit rounded-full bg-zinc-800 px-2 py-0.5 text-xs font-medium uppercase tracking-wider text-zinc-300">
                {song.gender}
            </span>

            <p className="text-sm text-zinc-400">
                {song.description ?? 'Sin descripción'}
            </p>

        </article>
    )
}

export default SongCard
