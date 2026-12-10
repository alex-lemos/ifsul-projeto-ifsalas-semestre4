import { useState } from "react";
import { FaArrowLeft, FaTrash } from "react-icons/fa";

import { deleteSolicitacao } from "../../services/solicitacaoService";

export default function ModalDeleteSolicitacao({
  solicitacao,
  back,
  close,
  onDeleted,
}) {
  const [excluindo, setExcluindo] = useState(false);
  const [erro, setErro] = useState("");

  const handleDelete = async () => {
    setExcluindo(true);
    setErro("");

    try {
      await deleteSolicitacao(solicitacao.id);
      onDeleted();
    } catch (error) {
      setErro(
        error.response?.data?.message ||
          error.message ||
          "Não foi possível excluir a solicitação.",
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
          <button type="button" className="atalho-btn" onClick={close}>
            Cancelar
          </button>
        </div>
      </div>

      <div className="card informacoes">
        <div className="informacoes-detalhes">
          <div className="campo">
            <strong>Solicitante:</strong>
            <p>{solicitacao.solicitante || "—"}</p>
          </div>
          <div className="campo">
            <strong>Status:</strong>
            <p>{solicitacao.status || "—"}</p>
          </div>
        </div>
      </div>

      <div className="card alerta-exclusao">
        <h2>Tem certeza que deseja excluir esta solicitação?</h2>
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
