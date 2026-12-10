import { axiosClient } from "./api";

export async function getSalas() {
  const { data } = await axiosClient.get("/api/v1/salas");
  return data;
}

export async function getSalaById(id) {
  const { data } = await axiosClient.get(
    `/api/v1/salas/${encodeURIComponent(id)}`
  );
  return data;
}

export async function createSala(sala) {
  const { data } = await axiosClient.post("/api/v1/salas", sala);
  return data;
}

export async function updateSala(id, sala) {
  const { data } = await axiosClient.put(
    `/api/v1/salas/${encodeURIComponent(id)}`,
    sala
  );
  return data;
}

export async function deleteSala(id) {
  const { data } = await axiosClient.delete(
    `/api/v1/salas/${encodeURIComponent(id)}`
  );
  return data;
}