import { useState } from "react";
import { FaSave, FaTrash } from "react-icons/fa";

const dadosIniciais = {
  nome: "",
  email: "",
  telefone: "",
};

// Exibe e controla os campos de cadastro e edição de departamentos.
export default function FormularioDepartamento({ onSubmit, initialData, modo }) {
  // Usa os dados do departamento ao editar ou valores vazios ao cadastrar.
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

  // Envia os campos sem espaços extras para a tela que usa o formulário.
  const handleSubmit = async (event) => {
    event.preventDefault();
    setErro("");
    setSalvando(true);

    try {
      await onSubmit({
        ...formData,
        nome: (formData.nome || "").trim(),
        email: (formData.email || "").trim(),
        telefone: (formData.telefone || "").trim(),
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
          "Não foi possível salvar o departamento.",
      );
    } finally {
      setSalvando(false);
    }
  };

  // Restaura os dados do departamento ou limpa os campos para novo cadastro.
  const handleReset = () => {
    setFormData({ ...dadosIniciais, ...(initialData || {}) });
    setErro("");
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <label htmlFor="nome">Nome</label>
      <input
        id="nome"
        type="text"
        name="nome"
        value={formData.nome || ""}
        onChange={handleChange}
        required
      />

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        name="email"
        value={formData.email || ""}
        onChange={handleChange}
      />

      <label htmlFor="telefone">Telefone</label>
      <input
        id="telefone"
        type="tel"
        name="telefone"
        value={formData.telefone || ""}
        onChange={handleChange}
      />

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
