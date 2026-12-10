import { axiosClient } from "./api";

export async function getDepartamentos() {
  const { data } = await axiosClient.get("/api/v1/departamentos");
  return data;
}

export async function getDepartamentoById(id) {
  const { data } = await axiosClient.get(
    `/api/v1/departamentos/${encodeURIComponent(id)}`
  );
  return data;
}

export async function createDepartamento(departamento) {
  const { data } = await axiosClient.post(
    "/api/v1/departamentos",
    departamento
  );
  return data;
}

export async function updateDepartamento(id, departamento) {
  const { data } = await axiosClient.put(
    `/api/v1/departamentos/${encodeURIComponent(id)}`,
    departamento
  );
  return data;
}

export async function deleteDepartamento(id) {
  const { data } = await axiosClient.delete(
    `/api/v1/departamentos/${encodeURIComponent(id)}`
  );
  return data;
}
