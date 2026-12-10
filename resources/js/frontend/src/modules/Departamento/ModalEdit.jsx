import { FaArrowLeft } from "react-icons/fa";

import FormularioDepartamento from "../../components/FormularioDepartamento";
import { useDados } from "../../contexts/Dados";
import { updateDepartamento } from "../../services/departamentoService";

export default function ModalEditDepartamento({ departamento, back, close }) {
  const { setDepartamentos } = useDados();

  const handleSubmit = async (dadosAtualizados) => {
    await updateDepartamento(departamento.id, dadosAtualizados);

    setDepartamentos((listaAtual) =>
      listaAtual.map((item) =>
        String(item.id) === String(departamento.id)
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
          <button type="button" className="atalho-btn vermelho" onClick={close}>
            Cancelar
          </button>
        </div>
      </div>

      <div className="card">
        <FormularioDepartamento
          key={departamento.id}
          onSubmit={handleSubmit}
          initialData={departamento}
          modo="edit"
        />
      </div>
    </div>
  );
}
