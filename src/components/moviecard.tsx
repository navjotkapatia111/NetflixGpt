import { IMG_URL } from '../utils/constants'

type moviecardProps={
  posterPath:string
}

const Moviecard = ({posterPath}:moviecardProps) => {
  console.log("Poster Path:", posterPath);
  if(!posterPath) return null
  return (
    <div className='w-32 sm:w-40 md:w-48 lg:w-56 flex-shrink-0 transition-transform hover:scale-105 cursor-pointer'>
      <img alt='MovieCard' className='w-full h-auto rounded-md' src={IMG_URL + posterPath}/>
    </div>
  )
}

export default Moviecard