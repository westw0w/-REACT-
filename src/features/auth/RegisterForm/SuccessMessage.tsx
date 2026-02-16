import { type FC } from "react";

import CustomButton from "@/shared/CustomButton";

import styles from "./RegisterForm.module.scss";

interface SuccessMessageProps {
  onSwitchToLogin: () => void;
}

const SuccessMessage: FC<SuccessMessageProps> = ({ onSwitchToLogin }) => {
  return (
    <div className={styles.successMessage}>
      <h3 className={styles.successTitle}>Регистрация завершена</h3>
      <p className={styles.successText}>Используйте вашу электронную почту для входа</p>
      <CustomButton
        type="button"
        variant="primary"
        onClick={onSwitchToLogin}
      >
        Войти
      </CustomButton>
    </div>
  );
};

export default SuccessMessage;