
import type { IRatingProps } from "./types";

import CustomIcon from "@/shared/CustomIcon";

import styles from "./Rating.module.scss";

const Rating = (props: IRatingProps) => {
  const {
    rating,
    styled = false,
    iconId,
    small = false,
  } = props;

  if (rating === null || rating === 0) {
    return null;
  }

  let backgroundClass = styles.rating;
  if (rating >= 8) {
    backgroundClass += " " + styles["rating--gold"];
  } else if (rating >= 7) {
    backgroundClass += " " + styles["rating--green"];
  } else if (rating >= 5) {
    backgroundClass += " " + styles["rating--gray"];
  } else {
    backgroundClass += " " + styles["rating--red"];
  }

  return (
    <div className={`${styled ? `${backgroundClass} ${styles.styled}` : styles.rating}${small ? ` ${styles["rating--small"]}` : ""}`}>
      {iconId &&
        <CustomIcon iconId={iconId} className={styles.icon} />
      }
      <span>{rating}</span>
    </div>
  );
};

export default Rating;