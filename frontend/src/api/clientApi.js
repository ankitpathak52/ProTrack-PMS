import apiClient from "./axiosClient";

export const clientApi = {
  create: (payload) => apiClient.post("/clients", payload),
  list: () => apiClient.get("/clients"),
  getById: (id) => apiClient.get(`/clients/${id}`),
};
