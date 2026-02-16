import type { Movie } from "@/api/Movie/types";

export interface IMovieState {
  data: Movie | null;
  topMovies: Movie[];
  favoriteMovies: Movie[];
  loading: boolean;
  error: string | null;
  genreMovies: {
    [genre: string]: Movie[];
  };
}

export interface IGenreState {
  items: string[];
  loading: boolean;
  error: string | null;
  genreMovies: {
    [genre: string]: Movie[];
  };
  randomMoviesByGenre: {
    [genre: string]: Movie;
  };
}