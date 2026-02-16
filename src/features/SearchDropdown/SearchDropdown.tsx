import { memo, type FC } from "react";
import { Link } from "react-router-dom";
import type { ISearchDropdownProps } from "./types";

import Rating from "@/shared/Rating";
import formatGenres from "@/utils/formatGenres";
import formatRuntime from "@/utils/formatRuntime";

import styles from "./SearchDropdown.module.scss";

const SearchDropdown: FC<ISearchDropdownProps> = memo(
  ({ isSearching, searchResults, onSelectMovie }) => {
    return (
      <div className={styles.dropdown}>
        {isSearching ? (
          <div className={styles.message}>Загрузка...</div>
        ) : searchResults.length > 0 ? (
          <ul className={styles.list}>
            {searchResults.map((movie) => (
              <li key={movie.id ?? movie.title}>
                <Link
                  to={movie.id != null ? `/film/${movie.id}` : "#"}
                  className={styles.link}
                  onClick={(e) => {
                    if (movie.id == null) e.preventDefault();
                    onSelectMovie(movie.id);
                  }}
                >
                  {movie.posterUrl && (
                    <img
                      src={movie.posterUrl}
                      alt={movie.title}
                      className={styles.poster}
                    />
                  )}
                  <div className={styles.topWrapper}>
                    <div className={styles.infoWrapper}>
                      <Rating rating={movie.tmdbRating} styled={true} iconId="icon-star" small={true} />
                      <span className={styles.releaseYear}>{movie.releaseYear}</span>
                      <span className={styles.genres}>{formatGenres(movie.genres)}</span>
                      <span className={styles.runtime}>{formatRuntime(movie.runtime)}</span>
                    </div>
                    <h2 className={styles.title}>{movie.title}</h2>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.message}>Ничего не найдено</div>
        )}
      </div>
    );
  }
);

SearchDropdown.displayName = "SearchDropdown";

export default SearchDropdown;
