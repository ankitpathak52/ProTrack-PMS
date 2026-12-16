import { useCallback } from "react";
import { useAppState } from "../state/useAppState";
import { employeeService } from "../services/employeeService";

export function useProfile() {
  const { state: { auth }, dispatch } = useAppState();
  const updateProfile = useCallback(async (payload) => {
    const updated = await employeeService.updateOwnProfile(payload);
    dispatch({ type: "auth/userUpdated", payload: updated });
    return updated;
  }, [dispatch]);
  return { user: auth.user, updateProfile };
}
