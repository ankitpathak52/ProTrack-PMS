import express from "express";
import dashboardController from "../controller/dashboard.controller.js";
import authenticate from "../../../middleware/authenticate.js";
import authorize from "../../../middleware/authorize.js";
import { ROLES } from "../../../constants/roles.js";

const router = express.Router();

router.get(
  "/summary",
  authenticate,
  authorize(ROLES.ADMIN, ROLES.EMPLOYEE),
  dashboardController.getSummary
);

export default router;
