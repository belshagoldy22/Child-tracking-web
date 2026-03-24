import { useMutation } from "@tanstack/react-query";
import * as AuthService from "../services/auth-service";

export const useSignIn = () => {
  return useMutation({
    mutationFn: (formData) => AuthService.signIn(formData),
  });
};

