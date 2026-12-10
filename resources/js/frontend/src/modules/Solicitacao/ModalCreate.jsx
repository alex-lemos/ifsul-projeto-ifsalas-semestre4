import Modal from "../../components/Modal/Modal";
import FormularioSolicitacao from "../../components/FormularioSolicitacao/FormularioSolicitacao";
import { createSolicitacao } from "../../services/solicitacaoService";

export default function ModalCreateSolicitacao({ close, onCreated }) {
  const handleSubmit = async (formData) => {
    const response = await createSolicitacao(formData);
    const novaSolicitacao = response?.data ?? response;

    if (
      !novaSolicitacao ||
      typeof novaSolicitacao !== "object" ||
      novaSolicitacao.id == null
    ) {
      throw new Error("A API não retornou os dados da solicitação criada.");
    }

    onCreated();
  };

  return (
    <Modal title="Criar Solicitação" close={close}>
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
          <FormularioSolicitacao
            key="nova-solicitacao"
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </Modal>
  );
}
