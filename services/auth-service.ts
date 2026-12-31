import { apiRequest } from "@/lib/api/client";
import type { ApiData, ApiMessage } from "@/types/api";
import type { User } from "@/types/user";
import type {
  ForgotPasswordInput,
  LoginInput,
  PasswordInput,
  ProfileInput,
  RegisterInput,
  ResetPasswordInput,
} from "@/features/auth/schemas";

export const authService = {
  register: (input: RegisterInput) => apiRequest<ApiData<User>>("POST", "/api/register", input),
  login: (input: LoginInput) => apiRequest<ApiData<User>>("POST", "/api/login", input),
  logout: () => apiRequest<void>("POST", "/api/logout"),
  forgotPassword: (input: ForgotPasswordInput) =>
    apiRequest<ApiMessage>("POST", "/api/forgot-password", input),
  resetPassword: (input: ResetPasswordInput & { token: string; email: string }) =>
    apiRequest<ApiMessage>("POST", "/api/reset-password", input),
  updateProfile: (input: ProfileInput) => apiRequest<ApiData<User>>("PUT", "/api/me", input),
  updatePassword: (input: PasswordInput) => apiRequest<ApiMessage>("PUT", "/api/me/password", input),
};
