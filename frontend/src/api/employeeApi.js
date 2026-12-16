import apiClient from "./axiosClient";

export const employeeApi = {
  create: (payload) => apiClient.post("/employees", payload),
  list: (params) => apiClient.get("/employees", { params }),
  getById: (id) => apiClient.get(`/employees/${id}`),
  update: (id, payload) => apiClient.patch(`/employees/${id}`, payload),
  remove: (id) => apiClient.delete(`/employees/${id}`),
  updateOwnProfile: (payload) =>
    apiClient.patch("/employees/me/profile", payload),
};
