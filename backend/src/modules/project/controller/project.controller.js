import asyncHandler from "../../../utils/asyncHandler.js";
import ApiResponse from "../../../utils/ApiResponse.js";
import projectService from "../service/project.service.js";

const projectController = {

  create: asyncHandler(async (req, res) => {
    const project = await projectService.createProject(req.body, req.user.id);

    return new ApiResponse(201, "Project created successfully", {
      project,
    }).send(res);
  }),

  list: asyncHandler(async (req, res) => {

    const { stage, search, page, limit } = req.query;

    const result = await projectService.listProjects({
      stage,
      search,
      page,
      limit,
    });

    return new ApiResponse(
      200,
      "Projects fetched successfully",
      result
    ).send(res);

  }),

  listMine: asyncHandler(async (req, res) => {

    const { stage, search, page, limit } = req.query;

    const result = await projectService.listMyProjects(
      req.user.id,
      {
        stage,
        search,
        page,
        limit,
      }
    );

    return new ApiResponse(
      200,
      "Assigned projects fetched successfully",
      result
    ).send(res);

  }),

  getById: asyncHandler(async (req, res) => {

    const project = await projectService.getProjectById(req.params.id);

    return new ApiResponse(
      200,
      "Project fetched successfully",
      {
        project,
      }
    ).send(res);

  }),

  update: asyncHandler(async (req, res) => {

    const project = await projectService.updateProject(
      req.params.id,
      req.body
    );

    return new ApiResponse(
      200,
      "Project updated successfully",
      {
        project,
      }
    ).send(res);

  }),

  updateProgress: asyncHandler(async (req, res) => {

    const project = await projectService.updateProgress(
      req.params.id,
      req.user.id,
      req.user.role,
      req.body.progress
    );

    return new ApiResponse(
      200,
      "Progress updated successfully",
      {
        project,
      }
    ).send(res);

  }),

  assignClient: asyncHandler(async (req, res) => {

    const project = await projectService.assignClient(
      req.params.id,
      req.body.clientId
    );

    return new ApiResponse(200, "Client assigned successfully", {
      project,
    }).send(res);

  }),

  assignTeam: asyncHandler(async (req, res) => {

    const project = await projectService.assignTeam(
      req.params.id,
      req.body
    );

    return new ApiResponse(200, "Team assigned successfully", {
      project,
    }).send(res);

  }),

  addMilestone: asyncHandler(async (req, res) => {

    const project = await projectService.addMilestone(
      req.params.id,
      req.body
    );

    return new ApiResponse(201, "Milestone created successfully", {
      project,
    }).send(res);

  }),

  addSprint: asyncHandler(async (req, res) => {

    const project = await projectService.addSprint(
      req.params.id,
      req.params.milestoneId,
      req.body
    );

    return new ApiResponse(201, "Sprint created successfully", {
      project,
    }).send(res);

  }),

  addTask: asyncHandler(async (req, res) => {

    const project = await projectService.addTask(
      req.params.id,
      req.params.milestoneId,
      req.params.sprintId,
      req.body
    );

    return new ApiResponse(201, "Task created successfully", {
      project,
    }).send(res);

  }),

  updateTaskStatus: asyncHandler(async (req, res) => {

    const project = await projectService.updateTaskStatus(
      req.params.id,
      req.params.milestoneId,
      req.params.sprintId,
      req.params.taskId,
      req.body.status
    );

    return new ApiResponse(200, "Task status updated successfully", {
      project,
    }).send(res);

  }),

  remove: asyncHandler(async (req, res) => {

    const result = await projectService.deleteProject(req.params.id);

    return new ApiResponse(
      200,
      result.message
    ).send(res);

  }),

};

export default projectController;