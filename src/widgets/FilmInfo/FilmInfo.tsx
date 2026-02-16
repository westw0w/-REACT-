import { languageNames } from "@/utils/formatLanguages";
import type { IFilmInfoProps } from "./types";

import styles from "./FilmInfo.module.scss";

const FilmInfo = ({ movie }: IFilmInfoProps) => {
  if (!movie) return null;

  const { language, budget, revenue, director, production, awardsSummary } = movie;

  return (
    <section className={styles.filmInfo}>
      <div className="container">
        <h2 className={styles.title}>О фильме</h2>
        <ul className={styles.list}>
          <li className={styles.item}>
            <span className={styles.header}>Язык оригинала</span>
            <span className={styles.lineDotted}></span>
            <span>{language ? languageNames[language] : "Нет информации"}</span>
          </li>
          <li className={styles.item}>
            <span className={styles.header}>Бюджет</span>
            <span className={styles.lineDotted}></span>
            <span>{budget ? budget : "Нет информации"}</span>
          </li>
          <li className={styles.item}>
            <span className={styles.header}>Выручка</span>
            <span className={styles.lineDotted}></span>
            <span>{revenue ? revenue : "Нет информации"}</span>
          </li>
          <li className={styles.item}>
            <span className={styles.header}>Режиссёр</span>
            <span className={styles.lineDotted}></span>
            <span>{director ? director : "Нет информации"}</span>
          </li>
          <li className={styles.item}>
            <span className={styles.header}>Продакшен</span>
            <span className={styles.lineDotted}></span>
            <span>{production ? production : "Нет информации"}</span>
          </li>
          <li className={styles.item}>
            <span className={styles.header}>Награды</span>
            <span className={styles.lineDotted}></span>
            <span>{awardsSummary ? awardsSummary : "Нет информации"}</span>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default FilmInfo;