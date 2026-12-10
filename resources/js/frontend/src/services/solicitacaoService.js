import { axiosClient } from "./api";

export async function getSolicitacoes(params) {
  const { data } = await axiosClient.get("/api/v1/solicitacoes", { params });
  return data;
}

export async function getResumoSolicitacoes() {
  const { data } = await axiosClient.get("/api/v1/solicitacoes/resumo");
  return data;
}

export async function filterSolicitacoes(params) {
  const { data } = await axiosClient.get("/api/v1/solicitacoes/filter", {params});
  return data;
}

export async function getSolicitacaoById(id) {
  const { data } = await axiosClient.get(
    `/api/v1/solicitacoes/${encodeURIComponent(id)}`
  );
  return data;
}

export async function createSolicitacao(solicitacao) {
  const { data } = await axiosClient.post("/api/v1/solicitacoes", solicitacao);
  return data;
}

export async function updateSolicitacao(id, solicitacao) {
  const { data } = await axiosClient.put(
    `/api/v1/solicitacoes/${encodeURIComponent(id)}`,
    solicitacao
  );
  return data;
}

export async function deleteSolicitacao(id) {
  const { data } = await axiosClient.delete(
    `/api/v1/solicitacoes/${encodeURIComponent(id)}`
  );
  return data;
}

