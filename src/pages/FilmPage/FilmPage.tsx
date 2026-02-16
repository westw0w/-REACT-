import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { fetchMovieByIdAsync } from "@/features/slices/movieSlice";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

import Footer from "@/widgets/Footer";
import Header from "@/widgets/Header";
import Hero from "@/widgets/Hero";
import FilmInfo from "@/widgets/FilmInfo";
import Loader from "@/shared/Loader";

import styles from "./FilmPage.module.scss";

const FilmPage = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { data: movie, loading, error } = useAppSelector(state => state.movie);
  const pageTitle = movie?.title;

  useEffect(() => {
    if (!id) return;
    dispatch(fetchMovieByIdAsync(id));
  }, [id, dispatch]);

  useDocumentTitle(pageTitle);

  if (loading) {
    return (
      <>
        <Header />
        <Loader />
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <div className="container">
          <h2 className={styles.title}>Ошибка загрузки фильма</h2>
          <p className={styles.text}>Фильм не найден</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <Hero movie={movie} random={false} />
      {movie && <FilmInfo movie={movie} />}
      <Footer />
    </>
  );
};

export default FilmPage;