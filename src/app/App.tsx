import { RouterProvider } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchMe } from "@/api/User/User";
import { setUser, setStatus, setError } from "@/stores/store";
import { useEffect } from "react";
import { queryClient } from "@/api/User/queryClient";
import { useAppDispatch } from "@/hooks";
import { fetchFavoriteMovies } from "@/features/slices/movieSlice";

import routes from "./routes";

function App() {
  const { data, error, isLoading, isSuccess, isError } = useQuery({
    queryFn: () => fetchMe(),
    queryKey: ["users", "me"],
    retry: 0,
  }, queryClient);

  const dispatch = useAppDispatch();



  useEffect(() => {
    if (isSuccess && data) {
      dispatch(setUser(data));
      dispatch(setStatus("succeeded"));
      dispatch(fetchFavoriteMovies());
    } else if (isError && error) {
      const message = error instanceof Error ? error.message : "Неизвестная ошибка";
      dispatch(setError(message));
      dispatch(setStatus("failed"));
    } else if (!isLoading) {
      dispatch(setStatus("idle"));
    }
  }, [isSuccess, data, isError, error, isLoading, dispatch]);

  return (
    <RouterProvider router={routes} />
  );
}

export default App;