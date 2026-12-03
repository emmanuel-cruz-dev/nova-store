const ACCESS_TOKEN_KEY = "nova_access_token";
const REFRESH_TOKEN_KEY = "nova_refresh_token";

type AuthFailureHandler = () => void;
let authFailureHandler: AuthFailureHandler | null = null;

export const registerAuthFailureHandler = (handler: AuthFailureHandler) => {
  authFailureHandler = handler;
};

export const notifyAuthFailure = () => {
  authFailureHandler?.();
};

export const getAccessToken = (): string | null => {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
};

export const getRefreshToken = (): string | null => {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
};

export const setTokens = (accessToken: string, refreshToken?: string | null) => {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  if (refreshToken) {
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  }
};

export const clearTokens = () => {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
};

