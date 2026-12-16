import ApiError from "../../../utils/ApiError.js";
import projectRepository from "../repository/project.repository.js";
import { PROJECT_STAGES } from "../../../constants/project.js";

function generateProjectCode() {
  return `P-${Math.floor(Math.random() * 900 + 100)}`;
}

const projectService = {

  async createProject(payload, createdBy) {

    const { milestone, ...rest } = payload;

    const project = await projectRepository.create({
      ...rest,
      projectCode: generateProjectCode(),
      stage: PROJECT_STAGES.PLANNING,
      progress: 0,
      milestones: milestone ? [milestone] : [],
      createdBy,
    });

    return projectRepository.findById(project._id);

  },

  async listProjects({ stage, search, page = 1, limit = 20 }) {

    const [projects, total] = await projectRepository.findAll({
      stage,
      search,
      page,
      limit,
    });

    return {
      projects,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
    };

  },

  async listMyProjects(
    userId,
    {
      stage,
      search,
      page = 1,
      limit = 20,
    }
  ) {

    const [projects, total] = await projectRepository.findByMember(
      userId,
      {
        stage,
        search,
        page,
        limit,
      }
    );

    return {
      projects,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
    };

  },

  async getProjectById(id) {

    const project = await projectRepository.findById(id);

    if (!project) {
      throw ApiError.notFound("Project not found");
    }

    return project;

  },

  async updateProject(id, payload) {

    const project = await projectRepository.updateById(id, payload);

    if (!project) {
      throw ApiError.notFound("Project not found");
    }

    return project;

  },

  async updateProgress(id, userId, userRole, progress) {

    const project = await projectRepository.findById(id);

    if (!project) {
      throw ApiError.notFound("Project not found");
    }

    const isMember =
      project.teamMembers.some(
        (member) => member._id.toString() === userId
      ) ||
      project.projectManager?._id?.toString() === userId;

    if (userRole !== "ADMIN" && !isMember) {
      throw ApiError.forbidden(
        "You do not have permission to update this project"
      );
    }

    const stage =
      progress >= 100
        ? PROJECT_STAGES.COMPLETED
        : progress > 0
        ? PROJECT_STAGES.EXECUTION
        : PROJECT_STAGES.PLANNING;

    return projectRepository.updateById(id, {
      progress,
      stage,
    });

  },

  async assignClient(id, clientId) {

    const project = await projectRepository.updateById(id, {
      client: clientId || null,
    });

    if (!project) {
      throw ApiError.notFound("Project not found");
    }

    return project;

  },

  async assignTeam(id, { pointOfContact, projectManager, teamMembers }) {

    const update = {};

    if (pointOfContact !== undefined) update.pointOfContact = pointOfContact;
    if (projectManager !== undefined) update.projectManager = projectManager;
    if (teamMembers !== undefined) update.teamMembers = teamMembers;

    const project = await projectRepository.updateById(id, update);

    if (!project) {
      throw ApiError.notFound("Project not found");
    }

    return project;

  },

  async addMilestone(id, data) {

    const project = await projectRepository.findRawById(id);

    if (!project) {
      throw ApiError.notFound("Project not found");
    }

    project.milestones.push({
      name: data.name,
      description: data.description || "",
      sprints: [],
    });

    await project.save();

    return projectRepository.findById(id);

  },

  async addSprint(id, milestoneId, data) {

    const project = await projectRepository.findRawById(id);

    if (!project) {
      throw ApiError.notFound("Project not found");
    }

    const milestone = project.milestones.id(milestoneId);

    if (!milestone) {
      throw ApiError.notFound("Milestone not found");
    }

    milestone.sprints.push({
      name: data.name,
      startDate: data.startDate,
      endDate: data.endDate,
      requirement: data.requirement || "",
      assignedTeam: data.assignedTeam || [],
      tasks: [],
    });

    await project.save();

    return projectRepository.findById(id);

  },

  async addTask(id, milestoneId, sprintId, data) {

    const project = await projectRepository.findRawById(id);

    if (!project) {
      throw ApiError.notFound("Project not found");
    }

    const milestone = project.milestones.id(milestoneId);

    if (!milestone) {
      throw ApiError.notFound("Milestone not found");
    }

    const sprint = milestone.sprints.id(sprintId);

    if (!sprint) {
      throw ApiError.notFound("Sprint not found");
    }

    const taskCount = project.milestones.reduce(
      (sum, m) =>
        sum + m.sprints.reduce((s, sp) => s + sp.tasks.length, 0),
      0
    );

    sprint.tasks.push({
      taskCode: `${project.projectCode}-${taskCount + 1}`,
      title: data.title,
      description: data.description || "",
      priority: data.priority || "Medium",
      tags: data.tags || [],
      startDate: data.startDate,
      dueDate: data.dueDate,
      assignedTo: data.assignedTo || [],
    });

    await project.save();

    return projectRepository.findById(id);

  },

  async updateTaskStatus(id, milestoneId, sprintId, taskId, status) {

    const project = await projectRepository.findRawById(id);

    if (!project) {
      throw ApiError.notFound("Project not found");
    }

    const milestone = project.milestones.id(milestoneId);
    if (!milestone) throw ApiError.notFound("Milestone not found");

    const sprint = milestone.sprints.id(sprintId);
    if (!sprint) throw ApiError.notFound("Sprint not found");

    const task = sprint.tasks.id(taskId);
    if (!task) throw ApiError.notFound("Task not found");

    task.status = status;

    await project.save();

    return projectRepository.findById(id);

  },

  async deleteProject(id) {

    const project = await projectRepository.deleteById(id);

    if (!project) {
      throw ApiError.notFound("Project not found");
    }

    return {
      message: "Project deleted successfully",
    };

  },

};

export default projectService;
