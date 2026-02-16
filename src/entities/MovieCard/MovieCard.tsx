import { useNavigate } from "react-router-dom";
import { useCallback } from "react";

import type { Movie } from "@/api/Movie/types";

import styles from "./MovieCard.module.scss";

const MovieCard = ({ movie }: { movie: Movie }) => {
  const navigate = useNavigate();

  const movieId = movie?.id;
  const handleGetMoviePage = useCallback((e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    if (movieId != null) {
      navigate(`/film/${movieId}`);
    }
  }, [movieId, navigate]);


  const posterUrl = movie.posterUrl || "https://placehold.co/220x350?text=Poster+not+found";

  return (
    <a href={movieId !== null ? `/film/${movieId}` : "#"} className={styles.card} onClick={handleGetMoviePage}>
      <img
        className={styles.poster}
        src={posterUrl}
        alt={movie.title} loading="lazy" />
    </a>
  );
};

export default MovieCard;