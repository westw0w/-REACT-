import type { FC } from "react";
import type { ICustomInputProps } from "./types";

import CustomIcon from "@/shared/CustomIcon";

import styles from "./CustomInput.module.scss";

const CustomInput: FC<ICustomInputProps> = ({ type = "text", className, name, value, onChange, placeholder, iconId }) => {
  return (
    <div className={styles.field}>
      <input
        type={type}
        className={className ? `input ${className}` : "input"}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={iconId ? { paddingLeft: "52px" } : undefined}
        autoComplete="off"
      />
      {iconId &&
        <CustomIcon iconId={iconId} className={styles.icon} />
      }
    </div>
  );
};

export default CustomInput;