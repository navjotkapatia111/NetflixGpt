import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../utils/appstore"
import { lan, type Language } from "../utils/languageconstants"
import { useRef } from "react"
import client from "../utils/openai"
import { API_OPTIONS } from "../utils/constants"
import { addMovie } from "../utils/gptSlice"

type MovieProps = {
  movie: string;
  year?: string;
}

const Gptsearchbar = () => {
  const dispatch = useDispatch()
  const langKey = useSelector((store:RootState)=>store.config.lang)as Language
  const searchText = useRef<HTMLInputElement | null>(null)

  const search_TMDB = async ({ movie, year }: MovieProps) => {
    const data = await fetch('https://api.themoviedb.org/3/search/movie?query=' + encodeURIComponent(movie) + '&include_adult=false&language=en-US&page=1', API_OPTIONS)
    const json = await data.json()
    if (year) {
      const filtered = json.results.filter((result: any) => result.release_date && result.release_date.startsWith(year))
      return filtered.length > 0 ? [filtered[0]] : (json.results.length > 0 ? [json.results[0]] : [])
    }
    return json.results.length > 0 ? [json.results[0]] : []
  }
  
  const handleClick = async () => {
    const query = searchText.current?.value
    const getQuery = `You are a professional movie recommendation engine. Based on the theme "${query}", list the top 10 related movies in a numbered list. Do not include any additional text, jokes, or roleplay. Only return the movie names with their release year.`

    try {
      const results = await client.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'user', content: getQuery }
        ],
      });
      const gptmovies = results.choices?.[0]?.message?.content?.split("\n")
      const promiseArray = (gptmovies ?? []).map((movieLine) => {
        const match = movieLine.match(/^[0-9]+\.\s*(.*?)\s*\((\d{4})\)/);
        const movieName = match ? match[1] : movieLine;
        const year = match ? match[2] : undefined;
        return search_TMDB({ movie: movieName, year });
      });
      const tmdb_result = await Promise.all(promiseArray)
      dispatch(addMovie({ gptMovies: gptmovies, gptResults: tmdb_result }))
    }
    catch (error: any) {
      return console.log('Error Occurred:- ', error.messages)
    }
  }
  return (
    <div className="pt-[35%] md:pt-[10%] flex justify-center">
        <form className="w-full md:w-1/2 grid grid-cols-12" onSubmit={(e)=>e.preventDefault()}>

            <input ref={searchText} type="text" className="p-4 m-4 col-span-9 border-2 border-black rounded-4xl bg-white text-lg text-black"
             placeholder={lan[langKey].placeholder}/>

            <button className="py-2 px-4 bg-red-600 text-white text-lg col-span-3 m-5 rounded-4xl hover:m-4 hover:text-xl" onClick={handleClick}>
              {lan[langKey].search}
            </button>
        </form>
    </div>
  )
}

export default Gptsearchbar