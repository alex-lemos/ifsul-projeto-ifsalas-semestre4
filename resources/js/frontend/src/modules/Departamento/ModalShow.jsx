import { FaEdit, FaTrash } from "react-icons/fa";
import Modal from "../../components/Modal/Modal";

export default function ModalShowDepartamento({
  departamento,
  close,
  edit,
  remove,
}) {
  return (
    <Modal title="Detalhes do Departamento" close={close}>
      <div className="conteudo">
        <div className="card atalhos">
          <h2>Ações:</h2>
          <div className="atalhos-buttons">
            <button type="button" onClick={edit} className="atalho-btn">
              <FaEdit /> Editar Departamento
            </button>
            <button
              type="button"
              onClick={remove}
              className="atalho-btn vermelho"
            >
              <FaTrash /> Excluir Departamento
            </button>
            <button type="button" onClick={close} className="atalho-btn">
              Fechar
            </button>
          </div>
        </div>

        <div className="card informacoes">
          <div className="informacoes-detalhes">
            <div className="campo">
              <strong>Nome:</strong>
              <p>{departamento.nome || "—"}</p>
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
      </div>
    </Modal>
  );
}
