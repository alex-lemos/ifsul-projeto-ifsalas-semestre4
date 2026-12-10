import Modal from "../../components/Modal/Modal";
import { useDados } from "../../contexts/Dados";
import FormularioSala from "../../components/FormularioSala";
import { createSala } from "../../services/salaService";

export default function ModalCreateSala({ close }) {
  const { setSalas } = useDados();

  const handleSubmit = async (formData) => {
    const response = await createSala(formData);
    const novaSala = response?.data ?? response;

    if (!novaSala || typeof novaSala !== "object" || novaSala.id == null) {
      throw new Error("A API não retornou os dados da sala criada.");
    }

    setSalas((listaAtual) => [...listaAtual, novaSala]);
    close();
  };

  return (
    <Modal title="Criar Sala" close={close}>
      <div className="conteudo">
        <div className="card atalhos">
          <h2>Ações:</h2>
          <div className="atalhos-buttons">
            <button
              type="button"
              onClick={close}
              className="atalho-btn vermelho"
            >
              Cancelar
            </button>
          </div>
        </div>

        <div className="card">
          <FormularioSala onSubmit={handleSubmit} modo="create" />
        </div>
      </div>
    </Modal>
  );
}
