import { useEffect } from "react"
import { API_OPTIONS } from "../utils/constants"
import { useDispatch } from "react-redux"
import { addnowplayingmovies } from "../utils/movieslice"

const Usenow = () => {
    const dispatch = useDispatch()
    const getnowplaying = async () => {
        const data = await fetch('https://api.themoviedb.org/3/movie/now_playing?page=1', API_OPTIONS)
        const json = await data.json()
        console.log("...json",json)
        dispatch(addnowplayingmovies(json.results))
    }

    useEffect(() => {
        getnowplaying()
    }, [])
}

export default Usenow
