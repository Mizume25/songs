import AppLayout from './components/app-layout'
import { useSongList } from './hooks/use-songs'
import SongList from './components/song-list';

function App() {

  const { data: songs, isPending, isError, error } = useSongList();

  return (
    <AppLayout>
      <div className='min-h-60 w-full rounded-lg bg-secondary gap-4 p-4 grid grid-cols-1 lg:grid-cols-4'>

        {isError
          ? <p className='col-span-full text-red-500'>Error cargando canciones: {error?.message}</p>
          : <SongList songs={songs} isPending={isPending} />}

      </div>
    </AppLayout>
  )
}

export default App
