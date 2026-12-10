import Modal from "../../components/Modal/Modal";
import { useDados } from "../../contexts/Dados";
import FormularioDepartamento from "../../components/FormularioDepartamento";
import { createDepartamento } from "../../services/departamentoService";

export default function ModalCreateDepartamento({ close }) {
  const { setDepartamentos } = useDados();

  const handleSubmit = async (formData) => {
    const response = await createDepartamento(formData);
    const novoDepartamento = response?.data ?? response;

    if (
      !novoDepartamento ||
      typeof novoDepartamento !== "object" ||
      novoDepartamento.id == null
    ) {
      throw new Error("A API não retornou os dados do departamento criado.");
    }

    setDepartamentos((listaAtual) => [...listaAtual, novoDepartamento]);
    close();
  };

  return (
    <Modal title="Criar Departamento" close={close}>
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
          <FormularioDepartamento onSubmit={handleSubmit} modo="create" />
        </div>
      </div>
    </Modal>
  );
}
