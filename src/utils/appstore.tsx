import {configureStore} from '@reduxjs/toolkit'
import userReducer from './slice'
import moviesReducer from './movieslice'
import gptReducer from './gptSlice'
import configReducer from './configSlice'

export const appstore = configureStore({
    
    reducer:{
        user:userReducer,
        movies:moviesReducer,
        gpt:gptReducer,
        config:configReducer,
    }
})

export type RootState = ReturnType<typeof appstore.getState>;
export type AppDispatch = typeof appstore.dispatch;