import { type FC, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/api/User/queryClient";
import { registerFormSchema, type RegisterFormType } from "./validation";
import { registerUser } from "@/api/User/User";

import FormField from "@/shared/CustomForm";
import CustomButton from "@/shared/CustomButton";
import CustomIcon from "@/shared/CustomIcon";

import styles from "./RegisterForm.module.scss";

const RegisterForm: FC<{ onSwitchToRegistered: () => void }> = ({ onSwitchToRegistered }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormType>({
    resolver: zodResolver(registerFormSchema)
  });
  const [serverError, setServerError] = useState<string | null>(null);

  const registrationMutation = useMutation({
    mutationFn: (data: { name: string, surname: string, email: string, password: string }) => registerUser({ name: data.name, surname: data.surname, email: data.email, password: data.password }),
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ["users", "me"] });
      onSwitchToRegistered();
    },
    onError(error: Error) {
      if (error.message.includes("exists")) {
        setServerError("Пользователь с таким email уже существует");
      } else {
        setServerError("Произошла ошибка при регистрации. Попробуйте позже.");
      }
    }
  }, queryClient)

  return (
    <>
      <h2 className={styles.title}>Регистрация</h2>
      <form className={styles.form} onSubmit={handleSubmit((data) => {
        setServerError(null);
        registrationMutation.mutate({ name: data.name, surname: data.surname, email: data.email, password: data.password });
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

        <FormField errorMessage={errors.name?.message}>
          <input
            type="text"
            placeholder="Имя"
            className={errors.name ? `${styles.input} ${styles.inputError}` : styles.input}
            autoComplete="name"
            {...register("name")}
          />
          <CustomIcon iconId="icon-user" className={styles.inputIcon} width="24" height="24" />
        </FormField>

        <FormField errorMessage={errors.surname?.message}>
          <input
            type="text"
            placeholder="Фамилия"
            className={errors.surname ? `${styles.input} ${styles.inputError}` : styles.input}
            autoComplete="surname"
            {...register("surname")}
          />
          <CustomIcon iconId="icon-user" className={styles.inputIcon} width="24" height="24" />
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

        <FormField errorMessage={errors.confirmPassword?.message}>
          <input
            type="password"
            placeholder="Подтвердите пароль"
            className={errors.confirmPassword ? `${styles.input} ${styles.inputError}` : styles.input}
            autoComplete="password"
            {...register("confirmPassword")}
          />
          <CustomIcon iconId="icon-key" className={styles.inputIcon} width="24" height="24" />
        </FormField>

        <CustomButton
          type="submit"
          variant="primary"
          disabled={registrationMutation.isPending}
        >
          Создать аккаунт
        </CustomButton>
        {serverError && <div className={styles.error}>{serverError}</div>}
      </form>
    </>
  );
};

export default RegisterForm;