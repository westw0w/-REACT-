import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";

import MainPage from "@/pages/MainPage/MainPage";
import Loader from "@/shared/Loader";
import UserPage from "@/pages/UserPage/UserPage";

const FilmPage = lazy(() => import("@/pages/FilmPage/FilmPage"));
const GenrePage = lazy(() => import("@/pages/GenrePage/GenrePage"));
const GenresListPage = lazy(() => import("@/pages/GenresListPage/GenresListPage"));

const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainPage />,
  },
  {
    path: "/film/:id",
    element: (
      <Suspense fallback={<Loader />}>
        <FilmPage />
      </Suspense>
    ),
  },
  {
    path: "/genres",
    element: (
      <Suspense fallback={<Loader />}>
        <GenresListPage />
      </Suspense>
    ),
  },
  {
    path: "/genre/:genre",
    element: (
      <Suspense fallback={<Loader />}>
        <GenrePage />
      </Suspense>
    ),
  },
  {
    path: "/lk",
    element: (
      <Suspense fallback={<Loader />}>
        <UserPage />
      </Suspense>
    ),
  },
]);

export default routes;