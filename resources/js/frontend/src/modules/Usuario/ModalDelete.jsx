import { useState } from "react";
import { FaArrowLeft, FaTrash } from "react-icons/fa";
import { useDados } from "../../contexts/Dados";
import { deleteUser } from "../../services/userService";

export default function ModalDeleteUsuario({ usuario, back, close }) {
  const { setUsuarios } = useDados();
  const [excluindo, setExcluindo] = useState(false);
  const [erro, setErro] = useState("");

  const handleDelete = async () => {
    setExcluindo(true);
    setErro("");

    try {
      await deleteUser(usuario.id);
      setUsuarios((listaAtual) =>
        listaAtual.filter((item) => String(item.id) !== String(usuario.id)),
      );
      close();
    } catch (error) {
      setErro(
        error.response?.data?.message ||
          error.message ||
          "Não foi possível excluir o usuário.",
      );
    } finally {
      setExcluindo(false);
    }
  };

  return (
    <div className="conteudo">
      <div className="card atalhos">
        <h2>Ações:</h2>
        <div className="atalhos-buttons">
          <button type="button" className="atalho-btn" onClick={back}>
            <FaArrowLeft /> Voltar
          </button>
          <button type="button" className="atalho-btn vermelho" onClick={close}>
            Cancelar
          </button>
        </div>
      </div>

      <div className="card informacoes">
        <div className="informacoes-detalhes">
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
        <h2>Tem certeza que deseja excluir este usuário?</h2>
        <h2>Essa ação não poderá ser desfeita. </h2>
        {erro && (
          <p role="alert" className="form-error">
            {erro}
          </p>
        )}
        <button
          type="button"
          onClick={handleDelete}
          className="btn-excluir"
          disabled={excluindo}
        >
          <FaTrash /> {excluindo ? "Excluindo..." : "Confirmar Exclusão"}
        </button>
      </div>
    </div>
  );
}
