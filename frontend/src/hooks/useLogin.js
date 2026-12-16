import { useCallback, useEffect } from "react";
import { useAppState } from "../state/useAppState";
import { authService } from "../services/authService";

export function useLogin() {
  const { state: { auth }, dispatch } = useAppState();

  useEffect(() => {
    const handleSessionExpired = () => dispatch({ type: "auth/sessionExpired" });
    window.addEventListener("auth:session-expired", handleSessionExpired);
    return () => window.removeEventListener("auth:session-expired", handleSessionExpired);
  }, [dispatch]);

  const login = useCallback(async (credentials) => {
    dispatch({ type: "auth/loginStart" });
    try {
      const user = await authService.login(credentials);
      dispatch({ type: "auth/loginSuccess", payload: user });
      return user;
    } catch (error) {
      dispatch({ type: "auth/loginFailure", payload: error.message });
      throw error;
    }
  }, [dispatch]);

  const logout = useCallback(async () => {
    await authService.logout();
    dispatch({ type: "auth/logout" });
  }, [dispatch]);

  const fetchCurrentUser = useCallback(async () => {
    dispatch({ type: "auth/bootstrapStart" });
    try {
      const user = await authService.getCurrentUser();
      dispatch({ type: "auth/bootstrapSuccess", payload: user });
      return user;
    } catch {
      dispatch({ type: "auth/bootstrapFailure" });
      return null;
    }
  }, [dispatch]);

  return {
    ...auth,
    isLoading: auth.status === "loading",
    login,
    logout,
    fetchCurrentUser,
  };
}
