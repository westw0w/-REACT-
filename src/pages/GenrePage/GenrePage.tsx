import { useParams } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "@/hooks";
import { useEffect } from "react";
import { loadGenres } from "@/features/slices/genreSlice";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

import Footer from "@/widgets/Footer";
import Header from "@/widgets/Header";
import FilmsByGenres from "@/widgets/FilmsByGenres/FilmsByGenre";
import Loader from "@/shared/Loader";
import formatGenres from "@/utils/formatGenres";

import styles from "./GenrePage.module.scss";

const GenrePage = () => {
  const { genre } = useParams();
  const { items: genres, loading } = useAppSelector(state => state.genre);
  const dispatch = useAppDispatch();

  const pageTitle = genre ? formatGenres([genre]) : undefined;
  useDocumentTitle(pageTitle);

  useEffect(() => {
    if (genres.length === 0) {
      dispatch(loadGenres());
    }
  }, [genres.length, dispatch]);

  if (loading && genres.length === 0) {
    return <Loader />;
  }

  if (!genre || !genres.includes(genre)) {
    return (
      <>
        <Header />
        <div className="container">
          <h2 className={styles.title}>Ошибка загрузки жанра</h2>
          <p className={styles.text}>Жанр не найден</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <FilmsByGenres genre={genre} />
      <Footer />
    </>
  );
};

export default GenrePage;