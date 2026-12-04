import type { Song } from "../types/definitions"
import SongCard from "./song-card";

interface SongListProps {
    songs: Song[] | undefined,
    isPending: boolean
}

function SongList({ songs, isPending }: SongListProps) {

    if (isPending) 
        return <IsProcessing />
    

    if (songs === undefined || songs.length === 0) {
        return (
            <div className="col-span-full text-center py-10 text-gray-400">
                No hay sonidos
            </div>
        )
    }

    return <List songs={songs} />
}



/***
 * Iterar items de Songs
 */
const List = ({ songs }: { songs: Song[] }) => {
    return songs.map((song, i) => (
        <SongCard key={i} song={song} />
    ));
}

/**
 *
 * Objetos de Carga
 */
const IsProcessing = () => {

    const index = [1, 2, 3, 4, 5 , 6 , 7 , 8 , 9 , 10]

    return index.map((v) => (
        <div key={v} className='border-glow h-40 rounded-2xl'>

        </div>
    ))
}




export default SongList
