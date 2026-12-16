import apiClient from "./axiosClient";

export const projectApi = {
  create: (payload) => apiClient.post("/projects", payload),
  list: (params) => apiClient.get("/projects", { params }),
  listMine: (params) => apiClient.get("/projects/mine", { params }),
  getById: (id) => apiClient.get(`/projects/${id}`),
  update: (id, payload) => apiClient.patch(`/projects/${id}`, payload),
  updateProgress: (id, progress) =>
    apiClient.patch(`/projects/${id}/progress`, { progress }),
  remove: (id) => apiClient.delete(`/projects/${id}`),

  assignClient: (id, clientId) =>
    apiClient.patch(`/projects/${id}/client`, { clientId }),

  assignTeam: (id, payload) =>
    apiClient.patch(`/projects/${id}/team`, payload),

  addMilestone: (id, payload) =>
    apiClient.post(`/projects/${id}/milestones`, payload),

  addSprint: (id, milestoneId, payload) =>
    apiClient.post(
      `/projects/${id}/milestones/${milestoneId}/sprints`,
      payload
    ),

  addTask: (id, milestoneId, sprintId, payload) =>
    apiClient.post(
      `/projects/${id}/milestones/${milestoneId}/sprints/${sprintId}/tasks`,
      payload
    ),

  updateTaskStatus: (id, milestoneId, sprintId, taskId, status) =>
    apiClient.patch(
      `/projects/${id}/milestones/${milestoneId}/sprints/${sprintId}/tasks/${taskId}/status`,
      { status }
    ),
};
