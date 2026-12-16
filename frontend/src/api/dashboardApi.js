import apiClient from "./axiosClient";

export const dashboardApi = {
  getSummary: () => apiClient.get("/dashboard/summary"),
};
