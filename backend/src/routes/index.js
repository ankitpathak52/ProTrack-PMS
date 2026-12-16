import express from "express";
import authRoutes from "../modules/auth/routes/auth.routes.js";
import employeeRoutes from "../modules/employee/routes/employee.routes.js";
import projectRoutes from "../modules/project/routes/project.routes.js";
import dashboardRoutes from "../modules/dashboard/routes/dashboard.routes.js";
import clientRoutes from "../modules/client/routes/client.routes.js";

const router = express.Router();
router.use("/auth", authRoutes);
router.use("/employees", employeeRoutes);
router.use("/projects", projectRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/clients", clientRoutes);

export default router;
