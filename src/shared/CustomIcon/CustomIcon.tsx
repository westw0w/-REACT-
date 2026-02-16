import type { ICustomIconProps } from "./types";
import spriteUrl from "@/assets/images/sprite.svg?url";

import styles from "./CustomIcon.module.scss";

const CustomIcon = (props: ICustomIconProps) => {
  const {
    iconId,
    className,
    color,
    width = "24",
    height = "24",
  } = props;

  const clsName = [styles.icon, className].filter(Boolean).join(" ");

  return (
    <>
      <svg
        className={clsName}
        width={width}
        height={height}
        style={color ? { color } : undefined}
        role="img"
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="xMidYMid meet"
      >
        <use href={`${spriteUrl}#${iconId}`} fill={color} />
      </svg>
    </>
  );
};

export default CustomIcon;