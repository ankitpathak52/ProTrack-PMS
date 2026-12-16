import { projectApi } from "../api/projectApi";
import { extractErrorMessage } from "../utils/errorMessage";

export const projectService = {
  async createProject(payload) {
    try {
      const { data } = await projectApi.create(payload);
      return data.data.project;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not create project"), { cause: error });
    }
  },

  async listProjects(params) {
    try {
      const { data } = await projectApi.list(params);
      return data.data;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not load projects"), { cause: error });
    }
  },

  async listMyProjects(params) {
    try {
      const { data } = await projectApi.listMine(params);
      return data.data;
    } catch (error) {
      throw new Error(
        extractErrorMessage(error, "Could not load your projects"),
        { cause: error }
      );
    }
  },

  async getProjectById(id) {
    try {
      const { data } = await projectApi.getById(id);
      return data.data.project;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not load project"), { cause: error });
    }
  },

  async updateProject(id, payload) {
    try {
      const { data } = await projectApi.update(id, payload);
      return data.data.project;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not update project"), { cause: error });
    }
  },

  async updateProgress(id, progress) {
    try {
      const { data } = await projectApi.updateProgress(id, progress);
      return data.data.project;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not update progress"), { cause: error });
    }
  },

  async deleteProject(id) {
    try {
      const { data } = await projectApi.remove(id);
      return data.message;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not delete project"), { cause: error });
    }
  },

  async assignClient(id, clientId) {
    try {
      const { data } = await projectApi.assignClient(id, clientId);
      return data.data.project;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not assign client"), { cause: error });
    }
  },

  async assignTeam(id, payload) {
    try {
      const { data } = await projectApi.assignTeam(id, payload);
      return data.data.project;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not assign team"), { cause: error });
    }
  },

  async addMilestone(id, payload) {
    try {
      const { data } = await projectApi.addMilestone(id, payload);
      return data.data.project;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not create milestone"), { cause: error });
    }
  },

  async addSprint(id, milestoneId, payload) {
    try {
      const { data } = await projectApi.addSprint(id, milestoneId, payload);
      return data.data.project;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not create sprint"), { cause: error });
    }
  },

  async addTask(id, milestoneId, sprintId, payload) {
    try {
      const { data } = await projectApi.addTask(
        id,
        milestoneId,
        sprintId,
        payload
      );
      return data.data.project;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not create task"), { cause: error });
    }
  },

  async updateTaskStatus(id, milestoneId, sprintId, taskId, status) {
    try {
      const { data } = await projectApi.updateTaskStatus(
        id,
        milestoneId,
        sprintId,
        taskId,
        status
      );
      return data.data.project;
    } catch (error) {
      throw new Error(
        extractErrorMessage(error, "Could not update task status"),
        { cause: error }
      );
    }
  },
};
