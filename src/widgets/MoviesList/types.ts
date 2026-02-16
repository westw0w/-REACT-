import type { Movie } from "@/api/Movie/types";

export interface IMoviesListProps {
  title: string;
  movies: Movie[];
  rated?: boolean;
}