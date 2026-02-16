import { RotatingLines } from "react-loader-spinner"
import type { FC } from "react";
import type { ILoaderProps } from "./types";

import styles from "./Loader.module.scss"

const Loader: FC<ILoaderProps> = (props) => {
  const {
    height,
    width,
  } = props;

  return (
    <div className={styles.loader} style={{ height: height, width: width }}>
      <RotatingLines
        visible={true}
        height="30"
        width="30"
        color="grey"
        strokeWidth="5"
        animationDuration="0.75"
        ariaLabel="rotating-lines-loading"
        wrapperStyle={{}}
        wrapperClass=""
      />
    </div>
  );
};

export default Loader;