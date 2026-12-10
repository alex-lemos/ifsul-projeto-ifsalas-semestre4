import { FaArrowLeft } from "react-icons/fa";
import FormularioSolicitacao from "../../components/FormularioSolicitacao/FormularioSolicitacao";
import { updateSolicitacao } from "../../services/solicitacaoService";

export default function ModalEditSolicitacao({
  solicitacao,
  back,
  close,
  onUpdated,
}) {
  const handleSubmit = async (formData) => {
    await updateSolicitacao(solicitacao.id, formData);
    onUpdated();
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

      <div className="card">
        <FormularioSolicitacao
          key={`${solicitacao.id}-${solicitacao.updated_at ?? solicitacao.data_solicitacao}`}
          initialData={solicitacao}
          modo="editar"
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
