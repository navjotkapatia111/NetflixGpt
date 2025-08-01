import { useDispatch } from "react-redux"
import { addpopular } from "../utils/movieslice"
import { API_OPTIONS } from "../utils/constants"
import {useEffect} from "react"

export const Usepopular = ()=>{
    const dispatch = useDispatch()
    const getpopular = async()=>{
        const data = await fetch("https://api.themoviedb.org/3/movie/popular?page=1",API_OPTIONS)
        const json = await data.json()
        dispatch(addpopular(json.results))
    }

    useEffect(() => {
        getpopular()
    }, [])
}