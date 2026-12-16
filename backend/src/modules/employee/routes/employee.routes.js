import express from "express";
import employeeController from "../controller/employee.controller.js";
import authenticate from "../../../middleware/authenticate.js";
import authorize from "../../../middleware/authorize.js";
import validate from "../../../middleware/validate.js";
import { ROLES } from "../../../constants/roles.js";
import {
  createEmployeeSchema,
  updateEmployeeSchema,
  updateOwnProfileSchema,
  listEmployeesSchema,
} from "../validator/employee.validator.js";

const router = express.Router();

router.use(authenticate);

router.patch(
  "/me/profile",
  authorize(ROLES.EMPLOYEE, ROLES.ADMIN),
  validate(updateOwnProfileSchema),
  employeeController.updateOwnProfile
);


router.post(
  "/",
  authorize(ROLES.ADMIN),
  validate(createEmployeeSchema),
  employeeController.create
);

router.get(
  "/",
  authorize(ROLES.ADMIN),
  validate(listEmployeesSchema),
  employeeController.list
);

router.get("/:id", authorize(ROLES.ADMIN), employeeController.getById);

router.patch(
  "/:id",
  authorize(ROLES.ADMIN),
  validate(updateEmployeeSchema),
  employeeController.update
);

router.delete("/:id", authorize(ROLES.ADMIN), employeeController.remove);

export default router;
