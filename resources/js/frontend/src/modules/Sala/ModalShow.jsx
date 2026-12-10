import { FaEdit, FaTrash } from "react-icons/fa";
import Modal from "../../components/Modal/Modal";

export default function ModalShowSala({ sala, close, edit, remove }) {
  return (
    <Modal title="Detalhes da Sala" close={close}>
      <div className="conteudo">
        <div className="card atalhos">
          <h2>Ações:</h2>
          <div className="atalhos-buttons">
            <button type="button" onClick={edit} className="atalho-btn">
              <FaEdit /> Editar Sala
            </button>
            <button
              type="button"
              onClick={remove}
              className="atalho-btn vermelho"
            >
              <FaTrash /> Excluir Sala
            </button>
            <button type="button" onClick={close} className="atalho-btn">
              Fechar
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
      </div>
    </Modal>
  );
}