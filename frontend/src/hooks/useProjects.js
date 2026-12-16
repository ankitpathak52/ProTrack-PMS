import { useCallback } from "react";
import { useAppState } from "../state/useAppState";
import { projectService } from "../services/projectService";

export function useProjects() {
  const { state, dispatch } = useAppState();
  const { projects, auth } = state;
  const role = auth.user?.role;

  const fetchProjects = useCallback(async (params) => {
    dispatch({ type: "projects/fetchStart" });
    try {
      const result = role === "ADMIN"
        ? await projectService.listProjects(params)
        : await projectService.listMyProjects(params);
      dispatch({ type: "projects/fetchSuccess", payload: result });
      return result;
    } catch (error) {
      dispatch({ type: "projects/fetchFailure", payload: error.message });
      return null;
    }
  }, [dispatch, role]);

  const createProject = useCallback(async (payload) => {
    const project = await projectService.createProject(payload);
    dispatch({ type: "projects/created", payload: project });
    return project;
  }, [dispatch]);
  const updateProgress = useCallback(async (id, progress) => {
    const project = await projectService.updateProgress(id, progress);
    dispatch({ type: "projects/progressUpdated", payload: project });
    return project;
  }, [dispatch]);
  const deleteProject = useCallback(async (id) => {
    await projectService.deleteProject(id);
    dispatch({ type: "projects/deleted", payload: id });
  }, [dispatch]);
  const fetchProjectById = useCallback(async (id) => {
    dispatch({ type: "projects/detailStart" });
    try {
      const project = await projectService.getProjectById(id);
      dispatch({ type: "projects/detailSuccess", payload: project });
      return project;
    } catch (error) {
      dispatch({ type: "projects/detailFailure", payload: error.message });
      throw error;
    }
  }, [dispatch]);

  const updateProjectDetail = useCallback(async (operation) => {
    const project = await operation();
    dispatch({ type: "projects/detailSuccess", payload: project });
    return project;
  }, [dispatch]);
  const assignClient = useCallback((id, clientId) => updateProjectDetail(() => projectService.assignClient(id, clientId)), [updateProjectDetail]);
  const assignTeam = useCallback((id, payload) => updateProjectDetail(() => projectService.assignTeam(id, payload)), [updateProjectDetail]);
  const addMilestone = useCallback((id, payload) => updateProjectDetail(() => projectService.addMilestone(id, payload)), [updateProjectDetail]);
  const addSprint = useCallback((id, milestoneId, payload) => updateProjectDetail(() => projectService.addSprint(id, milestoneId, payload)), [updateProjectDetail]);
  const addTask = useCallback((id, milestoneId, sprintId, payload) => updateProjectDetail(() => projectService.addTask(id, milestoneId, sprintId, payload)), [updateProjectDetail]);
  const updateTaskStatus = useCallback((id, milestoneId, sprintId, taskId, status) => updateProjectDetail(() => projectService.updateTaskStatus(id, milestoneId, sprintId, taskId, status)), [updateProjectDetail]);

  return {
    projects: projects.items,
    pagination: projects.pagination,
    isLoading: projects.status === "loading",
    error: projects.error,
    fetchProjects,
    createProject,
    updateProgress,
    deleteProject,
    currentProject: projects.currentProject,
    isCurrentLoading: projects.currentStatus === "loading",
    fetchProjectById,
    assignClient,
    assignTeam,
    addMilestone,
    addSprint,
    addTask,
    updateTaskStatus,
  };
}
