import { formatGenres } from "@/utils/formatGenres";
import { Link } from "react-router-dom";
import type { IGenresListProps } from "./types";

import Loader from "@/shared/Loader";

import styles from "./GenresList.module.scss";

const GenresList = (props: IGenresListProps) => {
  const {
    genres,
    movies,
  } = props;

  return (
    <section className={styles.genresList}>
      <div className="container">
        <h2 className={styles.title}>Жанры фильмов</h2>
        <ul className={styles.list}>
          {genres.map((genre) => (
            <li key={genre} className={styles.item}>
              <Link to={`/genre/${genre}`} className={styles.link}>
                {movies[genre]?.backdropUrl ? (
                  <div className={styles.card}>
                    <img
                      loading="lazy"
                      src={movies[genre]?.backdropUrl || "https://placehold.co/600x400?text=No+Image"}
                      alt={movies[genre]?.title || genre}
                      className={styles.cardImage}
                    />
                    <h2 className={styles.cardTitle}>{formatGenres([genre])}</h2>
                  </div>
                ) : (
                  <Loader width={288} height={220} />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default GenresList;