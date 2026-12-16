import asyncHandler from "../../../utils/asyncHandler.js";
import ApiResponse from "../../../utils/ApiResponse.js";
import employeeService from "../service/employee.service.js";

const employeeController = {

  create: asyncHandler(async (req, res) => {
    const employee = await employeeService.createEmployee(req.body);
    return new ApiResponse(201, "Employee created successfully", {
      employee,
    }).send(res);
  }),


  list: asyncHandler(async (req, res) => {
    const { search, page, limit } = req.query;
    const result = await employeeService.listEmployees({
      search,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
    return new ApiResponse(200, "Employees fetched successfully", result).send(
      res
    );
  }),

 
  getById: asyncHandler(async (req, res) => {
    const employee = await employeeService.getEmployeeById(req.params.id);
    return new ApiResponse(200, "Employee fetched successfully", {
      employee,
    }).send(res);
  }),


  update: asyncHandler(async (req, res) => {
    const employee = await employeeService.updateEmployee(
      req.params.id,
      req.body
    );
    return new ApiResponse(200, "Employee updated successfully", {
      employee,
    }).send(res);
  }),

  
  remove: asyncHandler(async (req, res) => {
    const result = await employeeService.deleteEmployee(req.params.id);
    return new ApiResponse(200, result.message).send(res);
  }),

  
  updateOwnProfile: asyncHandler(async (req, res) => {
    const user = await employeeService.updateOwnProfile(
      req.user.id,
      req.body
    );
    return new ApiResponse(200, "Profile updated successfully", { user }).send(
      res
    );
  }),
};

export default employeeController;
