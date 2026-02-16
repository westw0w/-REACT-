import { type FC, useState } from "react";
import type { IAuthModalProps, AuthMode } from "./types";

import CustomIcon from "@/shared/CustomIcon";
import styles from "./AuthModal.module.scss";
import LoginForm from "@/features/auth/LoginForm";
import RegisterForm from "@/features/auth/RegisterForm";
import SuccessMessage from "@/features/auth/RegisterForm/SuccessMessage";

const AuthModal: FC<IAuthModalProps> = ({ onClose }) => {
  const [authType, setAuthType] = useState<AuthMode>("login");

  const handleModeChange = () => {
    setAuthType((prevState) =>
      prevState === "register" ? "login" : "register",
    );
  };

  const handleSwitchToLogin = () => {
    setAuthType("login");
  };

  const handleSwitchToRegistered = () => {
    setAuthType("registered");
  };

  return (
    <div className={styles.modal} role="dialog" aria-modal="true">
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <CustomIcon className={styles.logo} iconId="icon-logo-auth" width="133" height="30" />
        <button className={styles.closeButton} onClick={onClose}>
          <CustomIcon iconId="icon-player-close" width="24" height="24" />
        </button>
        {authType === "login" && <LoginForm onClose={onClose} />}
        {authType === "register" && <RegisterForm onSwitchToRegistered={handleSwitchToRegistered} />}
        {authType === "registered" && <SuccessMessage onSwitchToLogin={handleSwitchToLogin} />}

        {authType != "registered" && (
          <button className={styles.modeButton} onClick={handleModeChange}>
            {authType === "login" && "Регистрация"}
            {authType === "register" && "У меня есть пароль"}
          </button>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
