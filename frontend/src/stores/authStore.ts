import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  axiosInstance,
  BackendUser,
  clearTokens,
  getAccessToken,
  getApiErrorDetail,
  mapBackendUser,
  registerAuthFailureHandler,
  setTokens,
  userService,
} from "../api";
import { AuthState, RegisterData, SafeUser } from "../types";

interface AuthTokensResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token?: string | null;
}

interface AuthResponse {
  tokens: AuthTokensResponse;
  user: BackendUser;
  message?: string;
}

const translateAuthError = (detail: string): string => {
  const lower = detail.toLowerCase();
  if (lower.includes("incorrect email or password")) {
    return "Correo electrónico o contraseña incorrectos";
  }
  if (lower.includes("account is deactivated")) {
    return "Esta cuenta está desactivada";
  }
  if (lower.includes("email already registered")) {
    return "El correo electrónico ya está registrado";
  }
  return detail;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      loading: true,
      authLoading: false,

      initializeAuth: async () => {
        const token = getAccessToken();
        if (!token) {
          set({ isAuthenticated: false, user: null, loading: false });
          return;
        }

        try {
          const response = await axiosInstance.get<BackendUser>("/auth/me");
          set({
            isAuthenticated: true,
            user: mapBackendUser(response.data),
            loading: false,
          });
        } catch {
          clearTokens();
          set({ isAuthenticated: false, user: null, loading: false });
        }
      },

      register: async (userData: RegisterData): Promise<SafeUser> => {
        set({ authLoading: true });

        try {
          const response = await axiosInstance.post<AuthResponse>(
            "/auth/register",
            {
              email: userData.email,
              password: userData.password,
              first_name: userData.firstName,
              last_name: userData.lastName,
            }
          );

          const { tokens, user } = response.data;
          setTokens(tokens.access_token, tokens.refresh_token);

          let mappedUser = mapBackendUser(user);

          if (userData.avatar && userData.avatar.trim() !== "") {
            try {
              mappedUser = await userService.updateMyProfile({
                avatar: userData.avatar.trim(),
              });
            } catch (avatarErr) {
              console.warn("Could not set initial avatar:", avatarErr);
            }
          }

          set({
            user: mappedUser,
            isAuthenticated: true,
            authLoading: false,
          });

          return mappedUser;
        } catch (error) {
          set({ authLoading: false });
          const message = translateAuthError(
            getApiErrorDetail(error, "Error al registrar usuario")
          );
          throw new Error(message);
        }
      },

      login: async (email: string, password: string): Promise<SafeUser> => {
        set({ authLoading: true });

        try {
          const response = await axiosInstance.post<AuthResponse>(
            "/auth/login",
            {
              email,
              password,
            }
          );

          const { tokens, user } = response.data;
          setTokens(tokens.access_token, tokens.refresh_token);

          const mappedUser = mapBackendUser(user);

          set({
            isAuthenticated: true,
            user: mappedUser,
            authLoading: false,
          });

          return mappedUser;
        } catch (error) {
          set({ authLoading: false });
          const message = translateAuthError(
            getApiErrorDetail(error, "Error al iniciar sesión")
          );
          throw new Error(message);
        }
      },

      logout: () => {
        if (getAccessToken()) {
          axiosInstance.post("/auth/logout").catch(() => {});
        }
        clearTokens();
        set({
          isAuthenticated: false,
          user: null,
        });
      },

      updateUserProfile: async (
        updateUserData: SafeUser
      ): Promise<SafeUser> => {
        set({ user: updateUserData });
        return updateUserData;
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.initializeAuth();
        }
      },
    }
  )
);

registerAuthFailureHandler(() => {
  useAuthStore.setState({ isAuthenticated: false, user: null, loading: false });
});
