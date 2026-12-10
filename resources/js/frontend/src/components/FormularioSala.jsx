import { useState } from "react";
import { FaSave, FaTrash } from "react-icons/fa";

const dadosIniciais = {
  numero: "",
  nome: "",
  capacidade: "",
  tipo_sala: "SALA",
};

// Exibe e controla os campos de cadastro e edição de salas.
export default function FormularioSala({ onSubmit, initialData, modo }) {
  // Usa os dados da sala ao editar ou os valores padrão ao cadastrar.
  const [formData, setFormData] = useState(() => ({
    ...dadosIniciais,
    ...(initialData || {}),
  }));
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  // Atualiza no estado o campo que foi alterado.
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((atual) => ({ ...atual, [name]: value }));
  };

  // Envia os campos normalizados para a tela que usa o formulário.
  const handleSubmit = async (event) => {
    event.preventDefault();
    setErro("");
    setSalvando(true);

    try {
      await onSubmit({
        ...formData,
        numero: formData.numero.trim(),
        nome: (formData.nome || "").trim(),
        capacidade:
          formData.capacidade === null ||
          formData.capacidade === undefined ||
          formData.capacidade === ""
            ? null
            : Number(formData.capacidade),
      });
    } catch (error) {
      const errosValidacao = error.response?.data?.errors;
      const primeiroErroValidacao = errosValidacao
        ? Object.values(errosValidacao).flat()[0]
        : null;

      setErro(
        error.response?.data?.message ||
          primeiroErroValidacao ||
          error.message ||
          "Não foi possível salvar a sala.",
      );
    } finally {
      setSalvando(false);
    }
  };

  // Restaura os dados da sala ou limpa os campos para um novo cadastro.
  const handleReset = () => {
    setFormData({ ...dadosIniciais, ...(initialData || {}) });
    setErro("");
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <label htmlFor="numero">Número</label>
      <input
        id="numero"
        type="text"
        name="numero"
        value={formData.numero}
        onChange={handleChange}
        required
      />

      <label htmlFor="nome">Nome</label>
      <input
        id="nome"
        type="text"
        name="nome"
        value={formData.nome || ""}
        onChange={handleChange}
      />

      <label htmlFor="capacidade">Capacidade</label>
      <input
        id="capacidade"
        type="number"
        name="capacidade"
        min="0"
        value={formData.capacidade ?? ""}
        onChange={handleChange}
      />

      <label htmlFor="tipo_sala">Tipo</label>
      <select
        id="tipo_sala"
        name="tipo_sala"
        value={formData.tipo_sala}
        onChange={handleChange}
        required
      >
        <option value="SALA">Sala</option>
        <option value="LAB">Laboratório</option>
      </select>

      {erro && <p role="alert" className="form-error">{erro}</p>}

      <div className="form-actions">
        <button type="submit" className="atalho-btn verde" disabled={salvando}>
          <FaSave /> {salvando ? "Salvando..." : "Salvar"}
        </button>
        <button
          type="button"
          className="atalho-btn vermelho"
          onClick={handleReset}
          disabled={salvando}
        >
          <FaTrash />{" "}
          {modo === "edit" ? "Desfazer alterações" : "Limpar formulário"}
        </button>
      </div>
    </form>
  );
}
