import express from "express";
import projectController from "../controller/project.controller.js";
import authenticate from "../../../middleware/authenticate.js";
import authorize from "../../../middleware/authorize.js";
import validate from "../../../middleware/validate.js";
import { ROLES } from "../../../constants/roles.js";
import {
  createProjectSchema,
  updateProjectSchema,
  updateProgressSchema,
  listProjectsSchema,
  assignClientSchema,
  assignTeamSchema,
  createMilestoneSchema,
  createSprintSchema,
  createTaskSchema,
  updateTaskStatusSchema,
} from "../validator/project.validator.js";

const router = express.Router();

router.use(authenticate);


router.get(
  "/mine",
  authorize(ROLES.EMPLOYEE, ROLES.ADMIN),
  projectController.listMine
);


router.patch(
  "/:id/progress",
  authorize(ROLES.EMPLOYEE, ROLES.ADMIN),
  validate(updateProgressSchema),
  projectController.updateProgress
);


router.post(
  "/",
  authorize(ROLES.ADMIN),
  validate(createProjectSchema),
  projectController.create
);

router.get(
  "/",
  authorize(ROLES.ADMIN),
  validate(listProjectsSchema),
  projectController.list
);

router.get("/:id", authorize(ROLES.ADMIN, ROLES.EMPLOYEE), projectController.getById);

router.patch(
  "/:id",
  authorize(ROLES.ADMIN),
  validate(updateProjectSchema),
  projectController.update
);

router.patch(
  "/:id/client",
  authorize(ROLES.ADMIN),
  validate(assignClientSchema),
  projectController.assignClient
);

router.patch(
  "/:id/team",
  authorize(ROLES.ADMIN),
  validate(assignTeamSchema),
  projectController.assignTeam
);

router.post(
  "/:id/milestones",
  authorize(ROLES.ADMIN),
  validate(createMilestoneSchema),
  projectController.addMilestone
);

router.post(
  "/:id/milestones/:milestoneId/sprints",
  authorize(ROLES.ADMIN),
  validate(createSprintSchema),
  projectController.addSprint
);

router.post(
  "/:id/milestones/:milestoneId/sprints/:sprintId/tasks",
  authorize(ROLES.ADMIN, ROLES.EMPLOYEE),
  validate(createTaskSchema),
  projectController.addTask
);

router.patch(
  "/:id/milestones/:milestoneId/sprints/:sprintId/tasks/:taskId/status",
  authorize(ROLES.ADMIN, ROLES.EMPLOYEE),
  validate(updateTaskStatusSchema),
  projectController.updateTaskStatus
);

router.delete("/:id", authorize(ROLES.ADMIN), projectController.remove);

export default router;
