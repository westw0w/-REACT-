import type { Movie } from "@/api/Movie/types";

export interface IHeroProps {
  movie: Movie | null;
  random: boolean;
  onRefresh?: () => void;
}