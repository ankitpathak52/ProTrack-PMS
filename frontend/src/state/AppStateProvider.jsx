import { useReducer } from "react";
import { AppStateContext } from "./context";

const initialState = {
  auth: { user: null, isAuthenticated: false, status: "idle", bootstrapped: false, error: null },
  clients: { items: [], status: "idle", error: null },
  dashboard: { summary: null, status: "idle", error: null },
  employees: {
    items: [],
    pagination: { total: 0, page: 1, limit: 20, totalPages: 1 },
    status: "idle",
    error: null,
  },
  projects: {
    items: [],
    pagination: { total: 0, page: 1, limit: 20, totalPages: 1 },
    status: "idle",
    error: null,
    currentProject: null,
    currentStatus: "idle",
  },
};

function reducer(state, { type, payload }) {
  switch (type) {
    case "auth/loginStart":
      return { ...state, auth: { ...state.auth, status: "loading", error: null } };
    case "auth/loginSuccess":
    case "auth/userUpdated":
      return {
        ...state,
        auth: {
          ...state.auth,
          user: type === "auth/userUpdated" ? { ...state.auth.user, ...payload } : payload,
          isAuthenticated: true,
          status: "succeeded",
          error: null,
        },
      };
    case "auth/loginFailure":
      return { ...state, auth: { ...state.auth, status: "failed", error: payload, isAuthenticated: false } };
    case "auth/logout":
    case "auth/sessionExpired":
      return { ...state, auth: { ...state.auth, user: null, isAuthenticated: false, status: "idle" } };
    case "auth/bootstrapStart":
      return { ...state, auth: { ...state.auth, status: "loading" } };
    case "auth/bootstrapSuccess":
      return { ...state, auth: { ...state.auth, status: "succeeded", bootstrapped: true, user: payload, isAuthenticated: Boolean(payload) } };
    case "auth/bootstrapFailure":
      return { ...state, auth: { ...state.auth, status: "failed", bootstrapped: true, user: null, isAuthenticated: false } };
    case "auth/clearError":
      return { ...state, auth: { ...state.auth, error: null } };
    case "clients/fetchStart":
      return { ...state, clients: { ...state.clients, status: "loading" } };
    case "clients/fetchSuccess":
      return { ...state, clients: { ...state.clients, status: "succeeded", items: payload } };
    case "clients/fetchFailure":
      return { ...state, clients: { ...state.clients, status: "failed", error: payload } };
    case "clients/created":
      return { ...state, clients: { ...state.clients, items: [payload, ...state.clients.items] } };
    case "clients/clearError":
      return { ...state, clients: { ...state.clients, error: null } };
    case "dashboard/fetchStart":
      return { ...state, dashboard: { ...state.dashboard, status: "loading" } };
    case "dashboard/fetchSuccess":
      return { ...state, dashboard: { ...state.dashboard, status: "succeeded", summary: payload } };
    case "dashboard/fetchFailure":
      return { ...state, dashboard: { ...state.dashboard, status: "failed", error: payload } };
    case "employees/fetchStart":
      return { ...state, employees: { ...state.employees, status: "loading" } };
    case "employees/fetchSuccess":
      return { ...state, employees: { ...state.employees, status: "succeeded", items: payload.employees, pagination: payload.pagination } };
    case "employees/fetchFailure":
      return { ...state, employees: { ...state.employees, status: "failed", error: payload } };
    case "employees/created":
      return { ...state, employees: { ...state.employees, items: [payload, ...state.employees.items] } };
    case "employees/updated":
      return { ...state, employees: { ...state.employees, items: state.employees.items.map((item) => item.id === payload.id ? payload : item) } };
    case "employees/deleted":
      return { ...state, employees: { ...state.employees, items: state.employees.items.filter((item) => item.id !== payload) } };
    case "employees/clearError":
      return { ...state, employees: { ...state.employees, error: null } };
    case "projects/fetchStart":
      return { ...state, projects: { ...state.projects, status: "loading" } };
    case "projects/fetchSuccess":
      return { ...state, projects: { ...state.projects, status: "succeeded", items: payload.projects, pagination: payload.pagination } };
    case "projects/fetchFailure":
      return { ...state, projects: { ...state.projects, status: "failed", error: payload } };
    case "projects/created":
      return { ...state, projects: { ...state.projects, items: [payload, ...state.projects.items] } };
    case "projects/progressUpdated":
      return { ...state, projects: { ...state.projects, items: state.projects.items.map((item) => item._id === payload._id ? payload : item) } };
    case "projects/deleted":
      return { ...state, projects: { ...state.projects, items: state.projects.items.filter((item) => item._id !== payload) } };
    case "projects/detailStart":
      return { ...state, projects: { ...state.projects, currentStatus: "loading" } };
    case "projects/detailSuccess":
      return { ...state, projects: { ...state.projects, currentStatus: "succeeded", currentProject: payload } };
    case "projects/detailFailure":
      return { ...state, projects: { ...state.projects, currentStatus: "failed", error: payload } };
    case "projects/clearError":
      return { ...state, projects: { ...state.projects, error: null } };
    default:
      return state;
  }
}

export function AppStateProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <AppStateContext.Provider value={{ state, dispatch }}>{children}</AppStateContext.Provider>;
}
