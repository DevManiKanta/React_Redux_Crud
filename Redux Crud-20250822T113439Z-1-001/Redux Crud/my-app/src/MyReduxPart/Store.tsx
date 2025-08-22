import { configureStore } from '@reduxjs/toolkit';
//  import mycounterSlice from "./Slice"
//  import {postReducer} from "../Redux/ApiSlice"
import MyCrudSlice from "./MySlice"

 const store = configureStore({
    reducer: {
    //   mySlice: mycounterSlice,
    //   MyApiData:postReducer,
      MyFetchedData:MyCrudSlice
    }
  });

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export default store