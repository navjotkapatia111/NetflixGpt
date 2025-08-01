import { IMG_URL } from '../utils/constants'

type moviecardProps={
  posterPath:string
}

const Moviecard = ({posterPath}:moviecardProps) => {
  console.log("Poster Path:", posterPath);
  if(!posterPath) return null
  return (
    <div className='w-46 pr-5'>
      <img alt='MovieCard' src={IMG_URL + posterPath}/>
    </div>
  )
}

export default Moviecard