import Moviecard from './moviecard'

type Movie = {
  poster_path:string,
  id:string
}
type moviebackgroundProps={
    title:string
    movies: Movie[]|null
}

const Movielist = ({title,movies}:moviebackgroundProps) => {
  return (
    <div className='px-2 sm:px-4 md:px-6 lg:px-8 mb-4 sm:mb-6'>
      <h1 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl py-2 sm:py-3 md:py-4 text-white font-bold'>{title}</h1>
      
        <div className='flex overflow-x-scroll hide-scrollbar scroll-smooth'>       
        <div className='flex gap-2 sm:gap-3 md:gap-4'>
         
          {Array.isArray(movies) && movies.map(movie=><Moviecard key={movie.id} posterPath={movie.poster_path}/>)}
        </div>
        </div>
    </div>
  )
}

export default Movielist