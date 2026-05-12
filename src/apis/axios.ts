import { useAuthStore } from "@/store/auth-store";
import axios from "axios";

export const api = axios.create({ baseURL: "http://localhost:8080", withCredentials: true });
export const apiInstance = axios.create({ baseURL: "http://localhost:8080", withCredentials: true });

let isRefreshing = false;
let refreshQueue: ((token: string) => void)[] = [];

const subscribeTokenRefresh = (cb: (token: string) => void) => {
  refreshQueue.push(cb);
};

const onRereshed = (token: string) => {
  refreshQueue.map((cb) => cb(token));
  refreshQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error;
    const originalRequest = config;

    if (response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve) => {
          subscribeTokenRefresh((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(api(originalRequest));
          });
        });
      }
      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const res = await apiInstance.post("/api/v1/auth/refresh");

        const { data } = res.data;
        useAuthStore.getState().setAuth(data.accessToken, data.user); // data.user hoặc data.message tùy API

        isRefreshing = false;
        onRereshed(data.accessToken);

        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        isRefreshing = false;
        useAuthStore.getState().logout();
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  },
);

api.interceptors.request.use(
  (config) => {
    if (config.url?.includes("/api/v1/auth/refresh")) return config;
    const token = useAuthStore.getState().accessToken;
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error),
);
