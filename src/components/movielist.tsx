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
    <div className='px-1'>
      <h1 className='text-3xl py-4 text-white'>{title}</h1>
      
        <div className='flex overflow-x-scroll '>       
        <div className='flex'>
         
          {Array.isArray(movies) && movies.map(movie=><Moviecard key={movie.id} posterPath={movie.poster_path}/>)}
        </div>
        </div>
    </div>
  )
}

export default Movielist