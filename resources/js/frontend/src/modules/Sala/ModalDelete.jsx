import { useState } from "react";
import { FaArrowLeft, FaTrash } from "react-icons/fa";

import { useDados } from "../../contexts/Dados";
import { deleteSala } from "../../services/salaService";

export default function ModalDeleteSala({ sala, back, close }) {
  const { setSalas } = useDados();
  const [excluindo, setExcluindo] = useState(false);
  const [erro, setErro] = useState("");

  const handleDelete = async () => {
    setExcluindo(true);
    setErro("");

    try {
      await deleteSala(sala.id);
      setSalas((listaAtual) =>
        listaAtual.filter((item) => String(item.id) !== String(sala.id)),
      );
      close();
    } catch (error) {
      setErro(
        error.response?.data?.message ||
          error.message ||
          "Não foi possível excluir a sala.",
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
          <button
            type="button"
            className="atalho-btn vermelho"
            onClick={close}
          >
            Cancelar
          </button>
        </div>
      </div>

      <div className="card informacoes">
        <div className="informacoes-detalhes">
          <div className="campo">
            <strong>Número:</strong>
            <p>{sala.numero}</p>
          </div>
          <div className="campo">
            <strong>Nome:</strong>
            <p>{sala.nome || "Sala sem nome"}</p>
          </div>
          <div className="campo">
            <strong>Capacidade:</strong>
            <p>{sala.capacidade ?? "—"}</p>
          </div>
          <div className="campo">
            <strong>Tipo:</strong>
            <p>{sala.tipo_sala}</p>
          </div>
        </div>
      </div>

      <div className="card alerta-exclusao">
        <h2>Tem certeza que deseja excluir esta sala?</h2>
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
