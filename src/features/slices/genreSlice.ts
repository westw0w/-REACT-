import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchGenres as apiFetchGenres, fetchMovieByGenre, fetchRandomMovieByGenre } from "@/api/Movie/Movie";
import type { IGenreState } from "./types";

const initialState: IGenreState = {
  items: [],
  genreMovies: {},
  randomMoviesByGenre: {},
  loading: true,
  error: null
};

export const loadGenres = createAsyncThunk("genre/loadGenres", async () => {
  const genres = await apiFetchGenres();
  return genres;
});

export const fetchGenreMovies = createAsyncThunk(
  "genre/fetchGenreMovies",
  async (genre: string) => {
    const movies = await fetchMovieByGenre(genre, 100);
    return { genre, movies };
  }
);

export const fetchRandomMovieGenre = createAsyncThunk(
  "genre/fetchRandomMovieGenre",
  async (genre: string) => {
    const movie = await fetchRandomMovieByGenre(genre);
    return { genre, movie };
  }
);

const genreSlice = createSlice({
  name: "genre",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    const handlePending = (state: IGenreState) => {
      state.loading = true;
      state.error = null;
    };

    const handleRejected = (state: IGenreState, action: { error: { message?: string } }, defaultMessage: string) => {
      state.loading = false;
      state.error = action.error.message || defaultMessage;
    };

    builder
      .addCase(loadGenres.pending, handlePending)
      .addCase(loadGenres.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(loadGenres.rejected, (state, action) => {
        handleRejected(state, action, "Ошибка загрузки жанров");
      })
      .addCase(fetchGenreMovies.pending, (state) => {
        state.error = null;
      })
      .addCase(fetchGenreMovies.fulfilled, (state, action) => {
        state.genreMovies[action.payload.genre] = action.payload.movies;
      })
      .addCase(fetchGenreMovies.rejected, (state, action) => {
        handleRejected(state, action, "Ошибка при загрузке фильма по жанру");
      })
      .addCase(fetchRandomMovieGenre.pending, (state) => {
        state.error = null;
      })
      .addCase(fetchRandomMovieGenre.fulfilled, (state, action) => {
        state.randomMoviesByGenre[action.payload.genre] = action.payload.movie;
      })
      .addCase(fetchRandomMovieGenre.rejected, (state, action) => {
        handleRejected(state, action, "Ошибка при загрузке случайного фильма по жанру");
      });
  },
});

export default genreSlice.reducer;