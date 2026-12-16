import { clientApi } from "../api/clientApi";
import { extractErrorMessage } from "../utils/errorMessage";

export const clientService = {
  async createClient(payload) {
    try {
      const { data } = await clientApi.create(payload);
      return data.data.client;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not create client"), { cause: error });
    }
  },

  async listClients() {
    try {
      const { data } = await clientApi.list();
      return data.data.clients;
    } catch (error) {
      throw new Error(extractErrorMessage(error, "Could not load clients"), { cause: error });
    }
  },
};
