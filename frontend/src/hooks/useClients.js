import { useCallback } from "react";
import { useAppState } from "../state/useAppState";
import { clientService } from "../services/clientService";

export function useClients() {
  const { state: { clients }, dispatch } = useAppState();
  const fetchClients = useCallback(async () => {
    dispatch({ type: "clients/fetchStart" });
    try {
      const items = await clientService.listClients();
      dispatch({ type: "clients/fetchSuccess", payload: items });
      return items;
    } catch (error) {
      dispatch({ type: "clients/fetchFailure", payload: error.message });
      throw error;
    }
  }, [dispatch]);
  const createClient = useCallback(async (payload) => {
    const client = await clientService.createClient(payload);
    dispatch({ type: "clients/created", payload: client });
    return client;
  }, [dispatch]);
  return { clients: clients.items, isLoading: clients.status === "loading", error: clients.error, fetchClients, createClient };
}
