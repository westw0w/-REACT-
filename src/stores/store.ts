import { combineReducers, configureStore, createSlice } from "@reduxjs/toolkit";
import type { AuthState } from "./types";

import movieReducer from "@/features/slices/movieSlice";
import genreReducer from "@/features/slices/genreSlice";

const initialState: AuthState = {
  user: null,
  status: "loading",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
    },
    setStatus: (state, action) => {
      state.status = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { setUser, clearUser, setStatus, setError } = authSlice.actions;

const rootReducer = combineReducers({
  movie: movieReducer,
  genre: genreReducer,
  auth: authSlice.reducer,
});

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;