import { useState, type FC, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "@/hooks";
import { toggleFavoriteMovie } from "@/features/slices/movieSlice";
import type { IHeroProps } from "./types";

import Loader from "@/shared/Loader";
import Rating from "@/shared/Rating";
import TrailerModal from "@/entities/TrailerModal";
import formatRuntime from "@/utils/formatRuntime";
import formatGenres from "@/utils/formatGenres";
import CustomButton from "@/shared/CustomButton";
import AuthModal from "@/entities/AuthModal";

import styles from "./Hero.module.scss";

const Hero: FC<IHeroProps> = (props) => {
  const {
    movie,
    random = false,
    onRefresh,
  } = props;

  const { user, status } = useAppSelector((state) => state.auth);
  const { favoriteMovies } = useAppSelector((state) => state.movie);
  const dispatch = useAppDispatch();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleRefresh = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    onRefresh?.();
  }, [onRefresh]);

  const handleTrailerClick = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const movieId = movie?.id?.toString();
  const handleGetMoviePage = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (movieId !== null && movieId !== undefined) {
      navigate(`/film/${movieId}`);
    }
  }, [movieId, navigate]);

  const handleFavoriteClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!user && status !== "succeeded") {
      setIsAuthModalOpen(true);
      return;
    }

    if (!movieId) {
      console.error("ID фильма не найден");
      return;
    }

    dispatch(toggleFavoriteMovie(movieId));
  };

  if (!movie) {
    return <Loader />
  }

  return (
    <section className={styles.hero}>
      <h1 className="visually-hidden">ВK Маруся</h1>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.infoWrapper}>
            <div className={styles.topWrapper}>
              <Rating rating={movie.tmdbRating} styled={true} iconId="icon-star" />
              <span className={styles.releaseYear}>{movie.releaseYear}</span>
              <span className={styles.genres}>{formatGenres(movie.genres)}</span>
              <span className={styles.runtime}>{formatRuntime(movie.runtime)}</span>
            </div>
            <div className={styles.textWrapper}>
              <h2 className={styles.title}>{movie.title}</h2>
              <p className={styles.plot}>{movie.plot}</p>
            </div>
            <div className={styles.buttonWrapper}>
              <CustomButton className={styles.trailerBtn} value="Трейлер" name="watchTrailer" type="button" variant="primary" onClick={handleTrailerClick} />
              {random && (
                <CustomButton
                  value="О фильме"
                  name="aboutMovie"
                  type="button"
                  variant="secondary"
                  onClick={handleGetMoviePage}
                />
              )}
              {favoriteMovies.some(favMovie => favMovie.id?.toString() === movie.id?.toString()) ?
                <CustomButton className={styles.favoriteActive} name="favorite" ariaLabel="Убрать из избранного" type="button" iconId="icon-favorite-active" variant="secondary" onClick={handleFavoriteClick} />
                :
                <CustomButton name="favorite" ariaLabel="Добавить в избранное" type="button" iconId="icon-favorite" variant="secondary" onClick={handleFavoriteClick} />
              }
              {random && <CustomButton name="refresh" ariaLabel="Обновить фильм" type="button" iconId="icon-refresh" variant="secondary" onClick={handleRefresh} />}
            </div>
          </div>
          <img className={styles.poster} src={movie.backdropUrl || "https://placehold.co/600x400?text=Poster+not+found"} alt={movie.title} />
        </div>
      </div>
      {isModalOpen && movie?.trailerYouTubeId && (
        <TrailerModal
          trailerUrl={movie.trailerYouTubeId}
          title={movie.title}
          onClose={handleCloseModal}
        />
      )}
      {isAuthModalOpen && <AuthModal onClose={() => setIsAuthModalOpen(false)} />}
    </section>
  );
};

export default Hero;
