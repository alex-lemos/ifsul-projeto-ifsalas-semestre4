import FormularioUsuario from "../../components/FormularioUsuario";
import Modal from "../../components/Modal/Modal";
import { useDados } from "../../contexts/Dados";
import { createUser } from "../../services/userService";

export default function ModalCreateUsuario({ close }) {
  const { setUsuarios } = useDados();

  const handleSubmit = async (formData) => {
    const response = await createUser(formData);
    const novoUsuario = response?.data ?? response;

    if (!novoUsuario || typeof novoUsuario !== "object" || !novoUsuario.id) {
      throw new Error("A API não retornou os dados do usuário criado.");
    }

    setUsuarios((listaAtual) => [...listaAtual, novoUsuario]);
    close();
  };

  return (
    <Modal title="Novo Usuário" close={close}>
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
          <FormularioUsuario onSubmit={handleSubmit} modo="create" />
        </div>
      </div>
    </Modal>
  );
}
