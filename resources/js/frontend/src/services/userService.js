import { axiosClient } from "./api";

function criarFormDataUsuario(user) {
  const formData = new FormData();

  Object.entries(user).forEach(([campo, valor]) => {
    if (valor !== null && valor !== undefined) {
      formData.append(campo, valor);
    }
  });

  return formData;
}

export async function getUsers() {
  const { data } = await axiosClient.get("/api/v1/users");
  return data;
}

export async function getUserById(id) {
  const { data } = await axiosClient.get(
    `/api/v1/users/${encodeURIComponent(id)}`
  );
  return data;
}

export async function createUser(user) {
  const formData = criarFormDataUsuario(user);
  const { data } = await axiosClient.post("/api/v1/users", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
}

export async function updateUser(id, user) {
  const formData = criarFormDataUsuario(user);
  formData.append("_method", "PUT");

  const { data } = await axiosClient.post(
    `/api/v1/users/${encodeURIComponent(id)}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return data;
}

export async function deleteUser(id) {
  const { data } = await axiosClient.delete(
    `/api/v1/users/${encodeURIComponent(id)}`
  );
  return data;
}

// Endpoint protegido para administradores alterarem o status de outro usuário
export async function updateUserAdminStatus(id, isAdmin) {
  const { data } = await axiosClient.put(
    `/api/v1/users/${encodeURIComponent(id)}/status`, {
      is_admin: isAdmin
    }
  );
  return data;
}

// encodeURIComponent - transforma caracteres especiais em códigos seguros para usar na URL.
