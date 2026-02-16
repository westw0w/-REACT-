import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchRandomMovie, fetchTopMovies as fetchTopMoviesAPI, fetchMovieById, getFavoriteMovies, addFavoriteMovie, removeFavoriteMovie } from "@/api/Movie/Movie";
import type { IMovieState } from "./types";

const initialState: IMovieState = {
  data: null,
  topMovies: [],
  favoriteMovies: [],
  genreMovies: {},
  loading: true,
  error: null,
};

export const fetchMovie = createAsyncThunk(
  "movie/fetchMovie",
  async () => {
    const response = await fetchRandomMovie();
    return response;
  }
);

export const fetchTopMovies = createAsyncThunk(
  "movie/fetchTopMovies",
  async () => {
    const response = await fetchTopMoviesAPI();
    return response;
  }
);

export const fetchMovieByIdAsync = createAsyncThunk(
  "movie/fetchMovieById",
  async (id: string | number) => {
    const response = await fetchMovieById(id);
    return response;
  }
);

export const fetchFavoriteMovies = createAsyncThunk(
  "movie/fetchFavoriteMovies",
  async () => {
    const response = await getFavoriteMovies();
    return response;
  }
);

export const toggleFavoriteMovie = createAsyncThunk(
  "movie/toggleFavorite",
  async (movieId: string, { getState }) => {
    const { movie } = getState() as { movie: IMovieState };
    const isFavorite = movie.favoriteMovies.some(favMovie => favMovie.id?.toString() === movieId);

    if (isFavorite) {
      await removeFavoriteMovie(movieId);
    } else {
      await addFavoriteMovie(movieId);
    }

    const updatedFavorites = await getFavoriteMovies();
    return updatedFavorites;
  }
);

const movieSlice = createSlice({
  name: "movie",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    const handlePending = (state: IMovieState) => {
      state.loading = true;
      state.error = null;
    };

    const handleRejected = (state: IMovieState, action: { error: { message?: string } }, defaultMessage: string) => {
      state.loading = false;
      state.error = action.error.message || defaultMessage;
    };

    builder
      .addCase(fetchMovie.pending, handlePending)
      .addCase(fetchMovie.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchMovie.rejected, (state, action) => {
        handleRejected(state, action, "Ошибка при загрузке фильма");
      })
      .addCase(fetchTopMovies.pending, handlePending)
      .addCase(fetchTopMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.topMovies = action.payload;
      })
      .addCase(fetchTopMovies.rejected, (state, action) => {
        handleRejected(state, action, "Ошибка при загрузке топ фильмов");
      })
      .addCase(fetchMovieByIdAsync.pending, handlePending)
      .addCase(fetchMovieByIdAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchMovieByIdAsync.rejected, (state, action) => {
        handleRejected(state, action, "Ошибка при загрузке фильма по ID");
      })
      .addCase(fetchFavoriteMovies.pending, handlePending)
      .addCase(fetchFavoriteMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.favoriteMovies = action.payload;
      })
      .addCase(fetchFavoriteMovies.rejected, (state, action) => {
        handleRejected(state, action, "Ошибка при загрузке избранных фильмов");
      })
      .addCase(toggleFavoriteMovie.fulfilled, (state, action) => {
        state.favoriteMovies = action.payload;
      })
  },
});

export const { clearError } = movieSlice.actions;

export default movieSlice.reducer;