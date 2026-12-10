import { axiosClient } from "./api";

export async function login(email, password) {
  await axiosClient.get("/sanctum/csrf-cookie");

  const credentials = { email, password };
  const { data } = await axiosClient.post("/api/v1/login", credentials);
  return data;
}

export async function logout() {
  const { data } = await axiosClient.post("/api/v1/logout");
  return data;
}

export async function getUser() {
  const { data } = await axiosClient.get("/api/v1/user");
  return data;
}