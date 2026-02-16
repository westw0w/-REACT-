import { z } from "zod";

export const LoginFormSchema = z.object({
  email: z.string().email("Некорректный email"),
  password: z.string().min(8, "Пароль должен содержать минимум 8 символов"),
});



export type LoginFormType = z.infer<typeof LoginFormSchema>;
