import { createSlice } from "@reduxjs/toolkit";

interface GptState {
    showsearch: boolean;
    gptResults: any[][] | null;
    gptMovies: string[]; 
}

const initialState: GptState = {
    showsearch: false,
    gptResults: null,
    gptMovies: [],
};

const gptSlice = createSlice({
    name: 'gpt',
    initialState,
    reducers: {
        toggleSearch: (state) => {
            state.showsearch = !state.showsearch
        },
        addMovie: (state, action) => {
            const { gptMovies, gptResults } = action.payload
            state.gptMovies = gptMovies
            state.gptResults = gptResults
        }
    }
})

export const { toggleSearch, addMovie } = gptSlice.actions
export default gptSlice.reducer