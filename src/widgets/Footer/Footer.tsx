import type { FC } from "react";

import CustomIcon from "@/shared/CustomIcon";

import styles from "./Footer.module.scss";

const Footer: FC = () => {
  return (
    <section className={styles.footer}>
      <div className={"container " + styles.container}>
        <div className={styles.social}>
          <a href="https://vk.com/" aria-label="Ссылка на VK">
            <CustomIcon iconId="icon-vk" color="white" width="36" height="36" />
          </a>
          <a href="https://www.youtube.com/" aria-label="Ссылка на YouTube">
            <CustomIcon iconId="icon-youtube" color="white" width="36" height="36" />
          </a>
          <a href="https://ok.ru/" aria-label="Ссылка на OK">
            <CustomIcon iconId="icon-ok" color="white" width="36" height="36" />
          </a>
          <a href="https://t.me/" aria-label="Ссылка на Telegram">
            <CustomIcon iconId="icon-telegram" color="white" width="36" height="36" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Footer;