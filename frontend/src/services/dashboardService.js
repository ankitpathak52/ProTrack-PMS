import { dashboardApi } from "../api/dashboardApi";
import { extractErrorMessage } from "../utils/errorMessage";

export const dashboardService = {
  async getSummary() {
    try {
      const { data } = await dashboardApi.getSummary();
      return data.data;
    } catch (error) {
      throw new Error(
        extractErrorMessage(error, "Could not load dashboard summary"),
        { cause: error }
      );
    }
  },
};
