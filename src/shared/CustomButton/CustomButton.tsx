import CustomIcon from "@/shared/CustomIcon";
import type { ICustomButtonProps } from "./types";

import styles from "./CustomButton.module.scss";

const CustomButton = (props: ICustomButtonProps) => {
  const {
    children,
    value,
    type,
    name,
    disabled = false,
    variant,
    iconId,
    ariaLabel,
    onClick,
    className,
  } = props;

  return (
    <>
      <button
        type={type}
        name={name}
        className={`${styles.btn} ${variant ? styles[variant] : ""} ${iconId ? styles.xs : ""} ${className} `}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
      >
        {iconId &&
          <CustomIcon iconId={iconId} className={styles.icon} />
        }
        {value}
        {children}
      </button>
    </>
  );
};

export default CustomButton;