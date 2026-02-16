import type { IMoviesListProps } from "./types";
import type { FC } from "react";

import MovieCard from "@/entities/MovieCard";
import Rating from "@/shared/Rating";

import styles from "./MoviesList.module.scss";

const MoviesList: FC<IMoviesListProps> = ({ title, movies, rated = false }) => {


  return (
    <section className={styles.moviesList}>
      <div className="container">
        <h2 className={styles.title}>{title}</h2>
        <ul className={styles.list}>
          {movies.map((movie, index) => (
            <li key={movie.id} className={styles.item}>
              {rated && <Rating rating={index + 1} />}
              <MovieCard movie={movie} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default MoviesList;