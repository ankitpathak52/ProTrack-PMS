import apiClient from "./axiosClient";

export const authApi = {
  login: (payload) => apiClient.post("/auth/login", payload),
  logout: () => apiClient.post("/auth/logout"),
  getCurrentUser: () => apiClient.get("/auth/me"),
  changePassword: (payload) =>
    apiClient.patch("/auth/change-password", payload),
};
