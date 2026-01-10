import Movielist from './movielist'
import { useSelector } from 'react-redux'
import type { RootState } from '../utils/appstore'

const Secondarycontainer = () => {
  const movies = useSelector((store:RootState)=>store.movies)

  return (
    movies&&(
    <div className="w-screen bg-black">
      <div className="-mt-20 sm:-mt-24 md:-mt-30 pl-2 sm:pl-4 md:pl-6 lg:pl-8 xl:pl-12 relative z-50">
      <Movielist title={"Now Playing"} movies={movies?.nowplayingmovies} />   
      <Movielist title={"Popular"}movies={movies?.popular} />
      <Movielist title={"Trending"} movies={movies?.toprated} />
      <Movielist title={"Upcoming"}movies={movies?.upcoming} />
      
      
      </div>      
    </div>
    )
  )
}

export default Secondarycontainer