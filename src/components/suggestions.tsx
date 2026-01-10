import { useSelector } from "react-redux"
import type { RootState } from "../utils/appstore"
import Movielist from "./movielist"

const Suggestions = () => {
  const {gptMovies, gptResults} = useSelector((store: RootState) => store.gpt)

  if (!gptMovies || !gptResults) return null

  return (
    <div className="p-2 sm:p-4 m-2 sm:m-4 text-white bg-black min-h-screen">
      <div>
        {gptMovies.map((movieName: string, index: number) => (
          <Movielist key={movieName} title={movieName} movies={gptResults[index]} />
        ))}
      </div>
    </div>
  )
}

export default Suggestions