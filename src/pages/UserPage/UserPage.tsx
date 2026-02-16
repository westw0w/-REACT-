import { useAppSelector, useAppDispatch } from "@/hooks";
import type { RootState } from "@/stores/store";
import { useNavigate } from "react-router-dom";
import { clearUser, setStatus } from "@/stores/store";
import { logout } from "@/api/User/User";
import { useEffect, useState } from "react";
import { fetchFavoriteMovies, toggleFavoriteMovie } from "@/features/slices/movieSlice";

import MovieCard from "@/entities/MovieCard/MovieCard";
import Footer from "@/widgets/Footer";
import Header from "@/widgets/Header";
import Loader from "@/shared/Loader";
import CustomIcon from "@/shared/CustomIcon";
import CustomButton from "@/shared/CustomButton";

import styles from "./UserPage.module.scss";

const UserPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user, status } = useAppSelector((state: RootState) => state.auth);
  const { favoriteMovies, loading } = useAppSelector((state: RootState) => state.movie);
  const loadingMovies = loading;
  const [activeTab, setActiveTab] = useState<"favorites" | "account">("favorites");

  useEffect(() => {
    dispatch(fetchFavoriteMovies());
  }, [dispatch]);

  const handleLogout = async () => {
    try {
      await logout();
      dispatch(clearUser());
      dispatch(setStatus("idle"));
      navigate("/");
    } catch (error) {
      console.error("Ошибка при выходе из аккаунта:", error);
    }
  };

  if (status === "loading") return <Loader />;
  if (!user) {
    navigate("/");
    return null;
  }

  const { name, surname, email } = user;
  const handleRemoveFromFavorites = async (movieId: number | null) => {
    if (movieId === null) {
      console.error("ID фильма не найден");
      return;
    }
    dispatch(toggleFavoriteMovie(movieId.toString()));
  };
  const userAvatar = `https://ui-avatars.com/api/?background=8d929b&color=fff&name=${name}+${surname}`;

  return (
    <>
      <Header />
      <section className={styles.userPage}>
        <div className={`container ${styles.container}`}>
          <h2 className={styles.title}>Мой аккаунт</h2>
          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${activeTab === "favorites" ? styles.active : ""}`}
              onClick={() => setActiveTab("favorites")}
            >
              <CustomIcon iconId="icon-favorite" width="24" height="24" />
              Избранные фильмы
            </button>
            <button
              className={`${styles.tab} ${activeTab === "account" ? styles.active : ""}`}
              onClick={() => setActiveTab("account")}
            >
              <CustomIcon iconId="icon-user" width="24" height="24" />
              Настройка аккаунта
            </button>
          </div>

          {activeTab === "favorites" ? (
            <>
              {loadingMovies ? (
                <Loader />
              ) : (
                <ul className={styles.list}>
                  {favoriteMovies.map((movie) => (
                    <li key={movie.id} className={styles.item}>

                      <MovieCard movie={movie} />
                      <button className={styles.buttonRemove} onClick={() => handleRemoveFromFavorites(movie.id)}>
                        <CustomIcon iconId="icon-player-close" width="24" height="24" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <div className={styles.column}>
              <div className={styles.info}>
                <div className={styles.infoItem}>
                  <img className={styles.image} src={userAvatar} alt="Аватар пользователя" />
                  <div className={styles.infoWrapper}>
                    <span className={styles.label}>Имя Фамилия</span>
                    <span className={styles.text}>{name} {surname}</span>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <div className={styles.image}>
                    <CustomIcon iconId="icon-email" width="24" height="24" />
                  </div>
                  <div className={styles.infoWrapper}>
                    <span className={styles.label}>Электронная почта</span>
                    <span className={styles.text}>{email}</span>
                  </div>
                </div>
              </div>
              <CustomButton type="button" variant="primary" onClick={handleLogout}>
                Выйти из аккаунта
              </CustomButton>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
};

export default UserPage;

