import { type FC } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormSchema, type LoginFormType } from "./validation";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/api/User/queryClient";
import { login } from "@/api/User/User";
import { useAppDispatch } from "@/hooks";
import { setUser, setStatus } from "@/stores/store";
import { fetchMe } from "@/api/User/User";

import CustomButton from "@/shared/CustomButton";
import CustomIcon from "@/shared/CustomIcon";
import FormField from "@/shared/CustomForm";
import Loader from "@/shared/Loader";

import styles from "./LoginForm.module.scss";

interface LoginFormProps {
  onClose?: () => void;
}

const LoginForm: FC<LoginFormProps> = ({ onClose }) => {

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormType>({
    resolver: zodResolver(LoginFormSchema)
  });

  const dispatch = useAppDispatch();

  const loginMutation = useMutation({
    mutationFn: (data: { email: string, password: string }) => login(data.email, data.password),
    onSuccess: async () => {
      try {
        const userData = await fetchMe();
        dispatch(setUser(userData));
        dispatch(setStatus("succeeded"));
        if (onClose) {
          onClose();
        }
      } catch (error) {
        dispatch(setStatus("failed"));
        console.error("Ошибка при получении данных пользователя:", error);
      }
    },
    onError(error) {
      dispatch(setStatus("failed"));
      console.error("Ошибка авторизации:", error);
    },
    onMutate: () => {
      <Loader />
    }
  }, queryClient);

  return (
    <form className={styles.form} onSubmit={handleSubmit((data) => {
      loginMutation.mutate({ email: data.email, password: data.password });
    })}>
      <FormField errorMessage={errors.email?.message}>
        <input

          type="email"
          placeholder="Электронная почта"
          className={errors.email ? `${styles.input} ${styles.inputError}` : styles.input}
          autoComplete="email"
          {...register("email")}
        />
        <CustomIcon iconId="icon-email" className={styles.inputIcon} width="24" height="24" />
      </FormField>

      <FormField errorMessage={errors.password?.message}>
        <input
          type="password"
          placeholder="Пароль"
          className={errors.password ? `${styles.input} ${styles.inputError}` : styles.input}
          autoComplete="password"
          {...register("password")}
        />
        <CustomIcon iconId="icon-key" className={styles.inputIcon} width="24" height="24" />

      </FormField>

      <CustomButton
        type="submit"
        variant="primary"
        disabled={loginMutation.isPending}
      >
        Войти
      </CustomButton>

      {loginMutation.isError && (
        <div className={styles.error}>
          Неверный email или пароль
        </div>
      )}
    </form>
  );
};

export default LoginForm;