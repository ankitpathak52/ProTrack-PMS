import { z } from "zod";

const milestoneInput = z.object({
  name: z.string().min(1, "Milestone name is required"),
  description: z.string().optional(),
});

export const createProjectSchema = z.object({
  body: z.object({
    projectName: z.string().min(2, "Project name is required"),
    industry: z.string().optional(),
    service: z.string().optional(),
    projectType: z.string().optional(),
    description: z.string().min(1, "Description is required"),
    startDate: z.string().min(1, "Start date is required"),
    endDate: z.string().min(1, "Target delivery date is required"),
    pointOfContact: z.string().min(1, "Point of contact is required"),
    projectManager: z.string().min(1, "Project manager is required"),
    teamMembers: z.array(z.string()).optional(),
    milestone: milestoneInput,
  }),
});

export const updateProjectSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    projectName: z.string().min(2).optional(),
    industry: z.string().optional(),
    service: z.string().optional(),
    projectType: z.string().optional(),
    description: z.string().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    pointOfContact: z.string().optional(),
    projectManager: z.string().optional(),
    teamMembers: z.array(z.string()).optional(),
    stage: z.string().optional(),
    status: z.string().optional(),
    priority: z.string().optional(),
    progress: z.number().min(0).max(100).optional(),
  }),
});

export const updateProgressSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    progress: z.number().min(0).max(100),
  }),
});

export const assignClientSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    clientId: z.string().nullable().optional(),
  }),
});

export const assignTeamSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    pointOfContact: z.string().optional(),
    projectManager: z.string().optional(),
    teamMembers: z.array(z.string()).optional(),
  }),
});

export const createMilestoneSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    name: z.string().min(1, "Milestone name is required"),
    description: z.string().optional(),
  }),
});

export const createSprintSchema = z.object({
  params: z.object({
    id: z.string().min(1),
    milestoneId: z.string().min(1),
  }),
  body: z.object({
    name: z.string().min(1, "Sprint name is required"),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    requirement: z.string().optional(),
    assignedTeam: z.array(z.string()).optional(),
  }),
});

export const createTaskSchema = z.object({
  params: z.object({
    id: z.string().min(1),
    milestoneId: z.string().min(1),
    sprintId: z.string().min(1),
  }),
  body: z.object({
    title: z.string().min(1, "Task title is required"),
    description: z.string().optional(),
    priority: z.enum(["Low", "Medium", "High"]).optional(),
    tags: z.array(z.string()).optional(),
    startDate: z.string().optional(),
    dueDate: z.string().optional(),
    assignedTo: z.array(z.string()).optional(),
  }),
});

export const updateTaskStatusSchema = z.object({
  params: z.object({
    id: z.string().min(1),
    milestoneId: z.string().min(1),
    sprintId: z.string().min(1),
    taskId: z.string().min(1),
  }),
  body: z.object({
    status: z.enum(["To Do", "In Progress", "Approval Pending", "Done"]),
  }),
});

export const listProjectsSchema = z.object({
  query: z.object({
    stage: z.string().optional(),
    search: z.string().optional(),
    page: z.coerce.number().int().positive().optional(),
    limit: z.coerce.number().int().positive().max(100).optional(),
  }),
});
