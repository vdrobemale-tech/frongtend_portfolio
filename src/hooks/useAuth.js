import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import { saveToken, removeToken, isTokenValid } from "../utils/authHelpers";

export default function useAuth() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const login = useCallback(async (email, password) => {
    setLoading(true);
    try {
      const { data } = await api.post("/api/admin/login", { email, password });
      const token = data?.token || data?.access_token;
      if (!token) throw new Error("No token returned from server");
      saveToken(token);
      return { ok: true };
    } catch (err) {
      return { ok: false, status: err?.response?.status, error: err };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    removeToken();
    navigate("/admin/login", { replace: true });
  }, [navigate]);

  return {
    login,
    logout,
    loading,
    isAuthenticated: isTokenValid(),
  };
}
