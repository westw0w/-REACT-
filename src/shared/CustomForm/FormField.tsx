import type { FC } from "react";
import type { IFormFieldProps } from "./types";

import styles from "./FormField.module.scss";


export const FormField: FC<IFormFieldProps> = ({
  children,
  label,
  errorMessage,
}) => {
  return (
    <label className={styles.field}>
      {label && <span className={styles.label}>{label}</span>}
      {children}
      {
        errorMessage && (
          <span className={styles.errorText}>{errorMessage}</span>
        )
      }
    </label>
  );
};

export default FormField;