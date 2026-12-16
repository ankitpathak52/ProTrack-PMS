import { employeeApi } from "../api/employeeApi";
import { extractErrorMessage } from "../utils/errorMessage";

export const employeeService = {
  async createEmployee(payload) {
    try {
      const { data } = await employeeApi.create(payload);
      return data.data.employee;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not create employee"), { cause: error });
    }
  },

  async listEmployees(params) {
    try {
      const { data } = await employeeApi.list(params);
      return data.data;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not load employees"), { cause: error });
    }
  },

  async getEmployeeById(id) {
    try {
      const { data } = await employeeApi.getById(id);
      return data.data.employee;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not load employee"), { cause: error });
    }
  },

  async updateEmployee(id, payload) {
    try {
      const { data } = await employeeApi.update(id, payload);
      return data.data.employee;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not update employee"), { cause: error });
    }
  },

  async deleteEmployee(id) {
    try {
      const { data } = await employeeApi.remove(id);
      return data.message;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not delete employee"), { cause: error });
    }
  },

  async updateOwnProfile(payload) {
    try {
      const { data } = await employeeApi.updateOwnProfile(payload);
      return data.data.user;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not update profile"), { cause: error });
    }
  },
};
