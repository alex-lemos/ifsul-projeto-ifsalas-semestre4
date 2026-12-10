import { FaArrowLeft } from "react-icons/fa";

import FormularioSala from "../../components/FormularioSala";
import { useDados } from "../../contexts/Dados";
import { updateSala } from "../../services/salaService";

export default function ModalEditSala({ sala, back, close }) {
  const { setSalas } = useDados();

  const handleSubmit = async (dadosAtualizados) => {
    await updateSala(sala.id, dadosAtualizados);

    setSalas((listaAtual) =>
      listaAtual.map((item) =>
        String(item.id) === String(sala.id)
          ? { ...item, ...dadosAtualizados }
          : item,
      ),
    );
    back();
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

      <div className="card">
        <FormularioSala
          key={sala.id}
          onSubmit={handleSubmit}
          initialData={sala}
          modo="edit"
        />
      </div>
    </div>
  );
}
