import { authApi } from "../api/authApi";
import { extractErrorMessage } from "../utils/errorMessage";

export const authService = {
  async login(credentials) {
    try {
      const { data } = await authApi.login(credentials);
      return data.data.user;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Invalid email or password"), { cause: error });
    }
  },

  async logout() {
    try {
      await authApi.logout();
    } catch (error) {
      console.error("Logout request failed:", extractErrorMessage(error));
    }
  },

  async getCurrentUser() {
    try {
      const { data } = await authApi.getCurrentUser();
      return data.data.user;
    } catch {
      return null;
    }
  },

  async changePassword(payload) {
    try {
      const { data } = await authApi.changePassword(payload);
      return data.message;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not change password"), { cause: error });
    }
  },
};
