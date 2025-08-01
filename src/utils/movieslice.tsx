import { createSlice } from "@reduxjs/toolkit";

const movieslice = createSlice({
    name:"movies",
    initialState:{
        nowplayingmovies:null,
        trailervideos:null,
        popular:null,
        toprated:null,
        upcoming:null
    },
    reducers:{
        addnowplayingmovies:(state,action)=>{
            state.nowplayingmovies = action.payload
            
        },
        addpopular:(state,action)=>{
            state.popular = action.payload
            
        },
        addtoprated:(state,action)=>{
            state.toprated = action.payload
        },
        addupcoming:(state,action)=>{
            state.upcoming = action.payload
        },
        addtrailervideos:(state,action)=>{
            state.trailervideos = action.payload
        },
    }
}) 
export const {addnowplayingmovies,addtrailervideos,addpopular,addtoprated,addupcoming} = movieslice.actions
export default movieslice.reducer