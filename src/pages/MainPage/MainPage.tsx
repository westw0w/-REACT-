import { lazy, Suspense, useEffect } from "react";
import { fetchMovie, fetchTopMovies } from "@/features/slices/movieSlice";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

import Header from "@/widgets/Header";
import Footer from "@/widgets/Footer";
import Loader from "@/shared/Loader";

const Hero = lazy(() => import("@/widgets/Hero"));
const MoviesList = lazy(() => import("@/widgets/MoviesList"));

const MainPage = () => {
  const dispatch = useAppDispatch();
  const { topMovies, data: movie } = useAppSelector((state) => state.movie);

  useEffect(() => {
    dispatch(fetchTopMovies());
    dispatch(fetchMovie());
  }, [dispatch]);

  useDocumentTitle();

  const handleRefresh = () => {
    dispatch(fetchMovie());
  };

  return (
    <>
      <Header />
      <Suspense fallback={<Loader />}>
        <Hero movie={movie} onRefresh={handleRefresh} random />
      </Suspense>
      <Suspense fallback={<Loader />}>
        <MoviesList title="Топ 10 фильмов" movies={topMovies} rated={true} />
      </Suspense>
      <Footer />
    </>
  );
};

export default MainPage;