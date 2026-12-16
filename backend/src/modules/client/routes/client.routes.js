import express from "express";
import clientController from "../controller/client.controller.js";
import authenticate from "../../../middleware/authenticate.js";
import authorize from "../../../middleware/authorize.js";
import validate from "../../../middleware/validate.js";
import { ROLES } from "../../../constants/roles.js";
import { createClientSchema } from "../validator/client.validator.js";

const router = express.Router();

router.use(authenticate);

router.post(
  "/",
  authorize(ROLES.ADMIN),
  validate(createClientSchema),
  clientController.create
);

router.get(
  "/",
  authorize(ROLES.ADMIN, ROLES.EMPLOYEE),
  clientController.list
);

router.get(
  "/:id",
  authorize(ROLES.ADMIN, ROLES.EMPLOYEE),
  clientController.getById
);

export default router;
