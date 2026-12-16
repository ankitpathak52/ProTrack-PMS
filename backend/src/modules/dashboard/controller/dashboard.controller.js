import asyncHandler from "../../../utils/asyncHandler.js";
import ApiResponse from "../../../utils/ApiResponse.js";
import dashboardService from "../service/dashboard.service.js";
import { ROLES } from "../../../constants/roles.js";

const dashboardController = {
  getSummary: asyncHandler(async (req, res) => {
    const summary =
      req.user.role === ROLES.ADMIN
        ? await dashboardService.getAdminSummary()
        : await dashboardService.getEmployeeSummary(req.user.id);

    return new ApiResponse(200, "Dashboard summary fetched", summary).send(
      res
    );
  }),
};

export default dashboardController;
