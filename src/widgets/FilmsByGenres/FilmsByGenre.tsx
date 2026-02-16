import { useState, useEffect, type FC, useMemo, useCallback } from "react";
import { useAppSelector } from "@/hooks";
import { fetchGenreMovies } from "@/features/slices/genreSlice";
import { useAppDispatch } from "@/hooks";
import type { Movie } from "@/api/Movie/types";
import type { IFilmsByGenreProps } from "./types";

import CustomButton from "@/shared/CustomButton/CustomButton";
import MovieCard from "@/entities/MovieCard/MovieCard";
import Loader from "@/shared/Loader";
import formatGenres from "@/utils/formatGenres";
import CustomIcon from "@/shared/CustomIcon";

import styles from "./FilmsByGenre.module.scss";


const FilmsByGenre: FC<IFilmsByGenreProps> = (props) => {
  const { genre } = props;
  const dispatch = useAppDispatch();
  const { genreMovies, loading } = useAppSelector(state => state.genre);
  const [visibleCount, setVisibleCount] = useState(15);
  const movies: Movie[] = useMemo(() => genreMovies[genre] || [], [genreMovies, genre]);
  const displayedMovies = useMemo(() => movies.slice(0, visibleCount), [movies, visibleCount]);


  useEffect(() => {
    if (genre && !genreMovies[genre]) {
      dispatch(fetchGenreMovies(genre));
    }
  }, [genre, dispatch, genreMovies]);


  const loadMore = useCallback(() => {
    setVisibleCount(prev => prev + 15);
  }, []);

  if (loading && !genreMovies[genre]) {
    return <Loader />;
  }

  return (
    <section className={styles.filmsByGenres}>
      <div className="container">
        <div className={styles.header}>
          <button className={styles.backButton} onClick={() => window.history.back()}>
            <CustomIcon iconId="icon-arrow-left" width="40" height="40" />
          </button>
          <h1 className={styles.title}>{formatGenres([genre])}</h1>
        </div>
        <ul className={styles.moviesGrid}>
          {displayedMovies.map((movie) => (
            <li key={movie.id} className={styles.moviesItem}>
              <MovieCard movie={movie} />
            </li>
          ))}
        </ul>
        {visibleCount < movies.length && (
          <div className={styles.loadMoreContainer}>
            <CustomButton type="button" variant="primary" onClick={loadMore}>Показать ещё</CustomButton>
          </div>
        )}
      </div>
    </section>
  );
};

export default FilmsByGenre;