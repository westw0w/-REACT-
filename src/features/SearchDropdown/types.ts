import type { Movie } from "@/api/Movie/types";

export interface ISearchDropdownProps {
  isSearching: boolean;
  searchResults: Movie[];
  onSelectMovie: (id: number | null) => void;
}
