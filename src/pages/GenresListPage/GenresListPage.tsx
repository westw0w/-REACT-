import { useAppDispatch, useAppSelector } from "@/hooks";
import { useEffect } from "react";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { loadGenres, fetchRandomMovieGenre } from "@/features/slices/genreSlice";
import type { RootState } from "@/stores/store";

import Header from "@/widgets/Header";
import Loader from "@/shared/Loader";
import Footer from "@/widgets/Footer";
import GenresList from "@/widgets/GenresList";


const GenresListPage = () => {
  const dispatch = useAppDispatch();
  const genres = useAppSelector((state: RootState) => state.genre.items);
  const genreMovies = useAppSelector((state: RootState) => state.genre.randomMoviesByGenre);
  const loading = useAppSelector((state: RootState) => state.genre.loading);

  useEffect(() => {
    dispatch(loadGenres());
  }, [dispatch]);

  useEffect(() => {
    if (genres.length > 0) {
      genres.forEach((genre: string) => {
        dispatch(fetchRandomMovieGenre(genre));
      });
    }
  }, [genres, dispatch]);

  useDocumentTitle("Жанры");

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Header />
      <GenresList genres={genres} movies={genreMovies} />
      <Footer />
    </>
  );
};

export default GenresListPage;