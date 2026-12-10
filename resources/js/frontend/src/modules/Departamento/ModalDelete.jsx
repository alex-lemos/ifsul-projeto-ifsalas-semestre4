import { useState } from "react";
import { FaArrowLeft, FaTrash } from "react-icons/fa";

import { useDados } from "../../contexts/Dados";
import { deleteDepartamento } from "../../services/departamentoService";

export default function ModalDeleteDepartamento({ departamento, back, close }) {
  const { setDepartamentos } = useDados();
  const [excluindo, setExcluindo] = useState(false);
  const [erro, setErro] = useState("");

  const handleDelete = async () => {
    setExcluindo(true);
    setErro("");

    try {
      await deleteDepartamento(departamento.id);
      setDepartamentos((listaAtual) =>
        listaAtual.filter(
          (item) => String(item.id) !== String(departamento.id),
        ),
      );
      close();
    } catch (error) {
      setErro(
        error.response?.data?.message ||
          error.message ||
          "Não foi possível excluir o departamento.",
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
            <p>{departamento.nome}</p>
          </div>
          <div className="campo">
            <strong>Email:</strong>
            <p>{departamento.email || "—"}</p>
          </div>
          <div className="campo">
            <strong>Telefone:</strong>
            <p>{departamento.telefone || "—"}</p>
          </div>
        </div>
      </div>

      <div className="card alerta-exclusao">
        <h2>Tem certeza que deseja excluir este departamento?</h2>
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
