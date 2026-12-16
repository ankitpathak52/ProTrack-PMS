import { useCallback } from "react";
import { useAppState } from "../state/useAppState";
import { dashboardService } from "../services/dashboardService";

export function useDashboard() {
  const { state: { dashboard }, dispatch } = useAppState();
  const fetchSummary = useCallback(async () => {
    dispatch({ type: "dashboard/fetchStart" });
    try {
      const summary = await dashboardService.getSummary();
      dispatch({ type: "dashboard/fetchSuccess", payload: summary });
      return summary;
    } catch (error) {
      dispatch({ type: "dashboard/fetchFailure", payload: error.message });
      throw error;
    }
  }, [dispatch]);
  return { summary: dashboard.summary, isLoading: dashboard.status === "loading", error: dashboard.error, fetchSummary };
}
