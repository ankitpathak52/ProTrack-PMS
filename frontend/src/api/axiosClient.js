import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:5002/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

let isHandlingSessionExpiry = false;

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401 && !isHandlingSessionExpiry) {
      isHandlingSessionExpiry = true;

      window.dispatchEvent(new CustomEvent("auth:session-expired"));

      setTimeout(() => {
        isHandlingSessionExpiry = false;
      }, 1000);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
