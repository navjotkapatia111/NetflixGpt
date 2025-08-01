import { useDispatch } from "react-redux"
import { API_OPTIONS } from "../utils/constants"
import { addtoprated } from "../utils/movieslice"
import { useEffect } from "react"

export const Usetoprate = async()=>{
    const dispatch = useDispatch()
    const gettoprate = async()=>{
        const data = await fetch("https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1",API_OPTIONS)
        const json = await data.json()
        dispatch(addtoprated(json.results))
    }
    useEffect(()=>{
        gettoprate()
    },[])
    
}