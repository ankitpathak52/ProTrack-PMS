import { useCallback } from "react";
import { useAppState } from "../state/useAppState";
import { employeeService } from "../services/employeeService";

export function useEmployees() {
  const { state: { employees }, dispatch } = useAppState();
  const fetchEmployees = useCallback(async (params) => {
    dispatch({ type: "employees/fetchStart" });
    try {
      const result = await employeeService.listEmployees(params);
      dispatch({ type: "employees/fetchSuccess", payload: result });
      return result;
    } catch (error) {
      dispatch({ type: "employees/fetchFailure", payload: error.message });
      throw error;
    }
  }, [dispatch]);
  const createEmployee = useCallback(async (payload) => {
    const employee = await employeeService.createEmployee(payload);
    dispatch({ type: "employees/created", payload: employee });
    return employee;
  }, [dispatch]);
  const updateEmployee = useCallback(async (id, payload) => {
    const employee = await employeeService.updateEmployee(id, payload);
    dispatch({ type: "employees/updated", payload: employee });
    return employee;
  }, [dispatch]);
  const deleteEmployee = useCallback(async (id) => {
    await employeeService.deleteEmployee(id);
    dispatch({ type: "employees/deleted", payload: id });
  }, [dispatch]);
  return {
    employees: employees.items,
    pagination: employees.pagination,
    isLoading: employees.status === "loading",
    error: employees.error,
    fetchEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee,
  };
}
