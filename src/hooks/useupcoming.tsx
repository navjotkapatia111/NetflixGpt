import { useDispatch } from "react-redux"
import { API_OPTIONS } from "../utils/constants"
import { addupcoming } from "../utils/movieslice"
import { useEffect } from "react"

export const Useupcoming = async()=>{
    const dispatch = useDispatch()
    const upcoming = async()=>{
        const data = await fetch('https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1',API_OPTIONS)
        const json = await data.json()
        dispatch(addupcoming(json.results))
    }
    useEffect(()=>{
        upcoming()
    },[])    
}