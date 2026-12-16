import ApiError from "../../../utils/ApiError.js";
import userRepository from "../../user/repository/user.repository.js";
import { ROLES } from "../../../constants/roles.js";

const employeeService = {
  async createEmployee(payload) {
    const existing = await userRepository.findByEmail(payload.email);

    if (existing) {
      throw ApiError.conflict("An account with this email already exists");
    }

    const employee = await userRepository.create({
      ...payload,
      role: ROLES.EMPLOYEE,
    });

    return employee.toSafeObject();
  },

  async listEmployees({ search, page = 1, limit = 20 }) {
    const [employees, total] = await userRepository.findAllEmployees({
      search,
      page,
      limit,
    });

    return {
      employees: employees.map((e) => e.toSafeObject()),
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
    };
  },

  async getEmployeeById(id) {
    const employee = await userRepository.findById(id);

    if (!employee || employee.role !== ROLES.EMPLOYEE) {
      throw ApiError.notFound("Employee not found");
    }

    return employee.toSafeObject();
  },

  async updateEmployee(id, payload) {
    const employee = await userRepository.findById(id);

    if (!employee || employee.role !== ROLES.EMPLOYEE) {
      throw ApiError.notFound("Employee not found");
    }

    if (payload.email && payload.email !== employee.email) {
      const existing = await userRepository.findByEmail(payload.email);

      if (existing && existing._id.toString() !== id) {
        throw ApiError.conflict("This email is already in use");
      }
    }

    const updated = await userRepository.updateById(id, payload);

    return updated.toSafeObject();
  },

  async deleteEmployee(id) {
    const employee = await userRepository.findById(id);

    if (!employee || employee.role !== ROLES.EMPLOYEE) {
      throw ApiError.notFound("Employee not found");
    }

    await userRepository.deleteById(id);

    return {
      message: "Employee removed successfully",
    };
  },

  async updateOwnProfile(userId, payload) {
    const user = await userRepository.findById(userId);

    if (!user) {
      throw ApiError.notFound("User not found");
    }

    // Only Admin can change email
    if (user.role !== ROLES.ADMIN) {
      if (payload.email && payload.email !== user.email) {
        throw ApiError.forbidden("Only Admin can change email.");
      }

      // Employees cannot change these fields
      delete payload.role;
      delete payload.department;
      delete payload.designation;
      delete payload.email;
    }

    // Email uniqueness check (Admin only)
    if (payload.email && payload.email !== user.email) {
      const existing = await userRepository.findByEmail(payload.email);

      if (existing && existing._id.toString() !== userId) {
        throw ApiError.conflict("This email is already in use");
      }
    }

    const updated = await userRepository.updateById(userId, payload);

    if (!updated) {
      throw ApiError.notFound("User not found");
    }

    return updated.toSafeObject();
  },
};

export default employeeService;