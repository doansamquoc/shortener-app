import { api } from "./axios";

export const urlApi = {
  create: async ({ actualUrl, title, shortCode }: { actualUrl: string; title: string | null; shortCode: string | null }) => {
    const { data } = await api.post("/api/v1/urls", { actualUrl, title, shortCode }, { headers: { "Content-Type": "application/json" } });
    return data;
  },
  getUrls: async () => {
    const { data } = await api.get("/api/v1/urls");
    return data;
  },
};
