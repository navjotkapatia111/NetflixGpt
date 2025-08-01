import { useDispatch } from "react-redux"
import { API_OPTIONS } from "../utils/constants"
import { addtrailervideos } from "../utils/movieslice"
import { useEffect } from "react"

const useTrailer = (movieId: string | number) => {
    const dispatch = useDispatch()
    const getMovies = async () => {
        const data = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`, API_OPTIONS)
        const json = await data.json()
        const filterdata = json.results.filter((video: { type: string }) => video.type === "Trailer")
        const trailer = filterdata.length ? filterdata[0] : json.results[0]
        dispatch(addtrailervideos(trailer))
    }
    useEffect(() => {
        if (movieId) getMovies()
    }, [movieId])
}
export default useTrailer