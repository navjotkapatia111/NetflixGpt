import { useSelector } from 'react-redux'
import Videotitle from './videotitle'
import VideoBackground from './videobackground'
import type { RootState } from '../utils/appstore'

const Maincontainer = () => {
  const movies = useSelector((store: RootState) => store.movies?.nowplayingmovies)
  if (!movies) return null
  const mainMovie = movies[0] as { original_title: string; overview: string; id: string | number }
  const { original_title, overview, id } = mainMovie
  return (
    <div className='pt-[20%] sm:pt-[15%] md:pt-[10%] lg:pt-0 bg-black'>
      <Videotitle title={original_title} overview={overview} />
      <VideoBackground movieId={id}/>
      
    </div>
  )
}

export default Maincontainer