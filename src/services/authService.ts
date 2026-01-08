import api from "../api/index";

export interface LoginPayload {
  gmail: string;
  password: string;
}

export const loginApi = async (data: LoginPayload) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};
