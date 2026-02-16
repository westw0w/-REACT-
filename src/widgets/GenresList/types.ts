import type { Movie } from "@/api/Movie/types";

export interface IGenresListProps {
  genres: string[];
  movies: Record<string, Movie>;
}