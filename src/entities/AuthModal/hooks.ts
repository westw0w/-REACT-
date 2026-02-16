import { useMutation } from "@tanstack/react-query";
import { login, registerUser } from "@/api/User/User";
import { queryClient } from "@/api/User/queryClient";
import type { Login, Register } from "@/api/User/types";

export const useLogin = () => {
  return useMutation({
    mutationFn: (loginData: Login) => login(loginData.email, loginData.password),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: (registerData: Register) => registerUser(registerData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
};