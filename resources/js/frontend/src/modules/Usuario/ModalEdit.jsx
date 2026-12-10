import { FaArrowLeft } from "react-icons/fa";
import FormularioUsuario from "../../components/FormularioUsuario";
import { useDados } from "../../contexts/Dados";
import { updateUser } from "../../services/userService";

export default function ModalEditUsuario({ usuario, back, close }) {
  const { setUsuarios } = useDados();

  const handleSubmit = async (formData) => {
    const response = await updateUser(usuario.id, formData);
    const usuarioAtualizado = response?.data ?? response;
    const dadosFormulario = {
      name: formData.name,
      email: formData.email,
    };

    setUsuarios((listaAtual) =>
      listaAtual.map((item) =>
        String(item.id) === String(usuario.id)
          ? {
              ...item,
              ...dadosFormulario,
              ...(usuarioAtualizado?.id ? usuarioAtualizado : {}),
            }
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
        <FormularioUsuario
          key={usuario.id}
          onSubmit={handleSubmit}
          initialData={usuario}
          modo="edit"
        />
      </div>
    </div>
  );
}
