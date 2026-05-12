import { api } from "./axios";

export const authApi = {
  exchangeToken: async (code: string) => {
    const { data } = await api.post("http://localhost:8080/api/v1/auth/exchange-token", {
      code,
    });
    return data;
  },
};
