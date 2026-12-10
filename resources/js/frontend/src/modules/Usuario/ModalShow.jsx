import { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

import Modal from "../../components/Modal/Modal";
import { useDados } from "../../contexts/Dados";
import { updateUserAdminStatus } from "../../services/userService";

export default function ModalShowUsuario({ usuario, close, edit, remove }) {
  const { setUsuarios } = useDados();
  const [alterandoAdmin, setAlterandoAdmin] = useState(false);
  const [erro, setErro] = useState("");

  const handleToggleAdmin = async () => {
    setAlterandoAdmin(true);
    setErro("");

    try {
      await updateUserAdminStatus(usuario.id, !usuario.is_admin);
      setUsuarios((listaAtual) =>
        listaAtual.map((item) =>
          String(item.id) === String(usuario.id)
            ? { ...item, is_admin: !item.is_admin }
            : item,
        ),
      );
    } catch (error) {
      setErro(
        error.response?.data?.message ||
          error.message ||
          "Não foi possível alterar o perfil do usuário.",
      );
    } finally {
      setAlterandoAdmin(false);
    }
  };

  return (
    <Modal title="Detalhes do Usuário" close={close}>
      <div className="conteudo">
        {/* Atalhos */}
        <div className="card atalhos">
          <h2>Ações:</h2>
          <div className="atalhos-buttons">
            <button type="button" onClick={edit} className="atalho-btn">
              <FaEdit /> Editar Usuário
            </button>
            <button
              type="button"
              onClick={remove}
              className="atalho-btn vermelho"
            >
              <FaTrash /> Excluir Usuário
            </button>
            <button type="button" onClick={close} className="atalho-btn">
              Fechar
            </button>
          </div>
        </div>

        {/* Informações principais */}
        <div className="card informacoes">
          <div className="informacoes-detalhes">
            <div className="campo campo--full campo-foto-usuario">
              <strong>Foto:</strong>
              {usuario.foto ? (
                <img
                  src={usuario.foto}
                  alt={`Foto de ${usuario.name}`}
                  className="usuario-foto-detalhe"
                />
              ) : (
                <p>Sem foto cadastrada</p>
              )}
            </div>
            <div className="campo">
              <strong>Nome:</strong>
              <p>{usuario.name}</p>
            </div>
            <div className="campo">
              <strong>Email:</strong>
              <p>{usuario.email}</p>
            </div>
            <div className="campo">
              <strong>Tipo de usuário:</strong>
              <p>{usuario.is_admin ? "Administrador" : "Usuário"}</p>
            </div>
          </div>
        </div>

        <div className="card alerta-exclusao">
          <h2>Alterar perfil do usuário.</h2>
          {erro && (
            <p role="alert" className="form-error">
              {erro}
            </p>
          )}
          <button
            type="button"
            onClick={handleToggleAdmin}
            className="btn-excluir"
            disabled={alterandoAdmin}
          >
            {alterandoAdmin
              ? "Atualizando..."
              : usuario.is_admin
                ? "Rebaixar para usuário"
                : "Promover a administrador"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
