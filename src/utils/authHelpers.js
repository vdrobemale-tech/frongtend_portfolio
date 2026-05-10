import { jwtDecode } from "jwt-decode";

const KEY = "admin_token";

export const saveToken = (token) => {
  try {
    localStorage.setItem(KEY, token);
  } catch (_) {}
};

export const getToken = () => {
  try {
    return localStorage.getItem(KEY);
  } catch (_) {
    return null;
  }
};

export const removeToken = () => {
  try {
    localStorage.removeItem(KEY);
  } catch (_) {}
};

export const isTokenValid = () => {
  const token = getToken();
  if (!token) return false;
  try {
    const decoded = jwtDecode(token);
    if (!decoded?.exp) return true; // no exp claim → assume valid until 401
    return decoded.exp * 1000 > Date.now();
  } catch (_) {
    return false;
  }
};
