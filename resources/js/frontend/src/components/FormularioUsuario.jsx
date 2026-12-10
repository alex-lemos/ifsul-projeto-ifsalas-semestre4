import { useEffect, useRef, useState } from "react";
import { FaSave, FaTrash } from "react-icons/fa";
import { tipoImagemPermitido } from "../utils/validarImagem";

const dadosIniciais = {
  name: "",
  email: "",
  password: "",
  foto: null,
};

export default function FormularioUsuario({ onSubmit, initialData, modo }) {
  const fotoInputRef = useRef(null);
  const fotoPreviewRef = useRef("");
  const [formData, setFormData] = useState(() => ({
    ...dadosIniciais,
    name: initialData?.name || "",
    email: initialData?.email || "",
  }));
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [fotoPreview, setFotoPreview] = useState("");

  useEffect(() => {
    return () => {
      if (fotoPreviewRef.current) {
        URL.revokeObjectURL(fotoPreviewRef.current);
      }
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFotoChange = (event) => {
    const arquivo = event.target.files?.[0] || null;
    if (fotoPreviewRef.current) {
      URL.revokeObjectURL(fotoPreviewRef.current);
    }

    fotoPreviewRef.current = "";
    setFotoPreview("");
    setFormData((prev) => ({
      ...prev,
      foto: null,
    }));

    if (!arquivo) {
      return;
    }

    if (!tipoImagemPermitido(arquivo)) {
      event.target.value = "";
      setErro("Formato inválido. Selecione uma imagem JPG, PNG ou WEBP.");
      return;
    }

    const urlTemporaria = URL.createObjectURL(arquivo);
    fotoPreviewRef.current = urlTemporaria;
    setFotoPreview(urlTemporaria);
    setFormData((prev) => ({
      ...prev,
      foto: arquivo,
    }));
    setErro("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErro("");
    setSalvando(true);

    try {
      const dadosUsuario = {
        name: formData.name.trim(),
        email: formData.email.trim(),
      };

      if (formData.foto) {
        dadosUsuario.foto = formData.foto;
      }

      if (modo === "create" || formData.password !== "") {
        dadosUsuario.password = formData.password;
      }

      await onSubmit(dadosUsuario);
    } catch (error) {
      const errosValidacao = error.response?.data?.errors;
      const primeiroErroValidacao = errosValidacao
        ? Object.values(errosValidacao).flat()[0]
        : null;

      setErro(
        error.response?.data?.message ||
          primeiroErroValidacao ||
          error.message ||
          "Não foi possível salvar o usuário."
      );
    } finally {
      setSalvando(false);
    }
  };

  const handleReset = () => {
    setFormData({
      ...dadosIniciais,
      name: initialData?.name || "",
      email: initialData?.email || "",
    });
    if (fotoInputRef.current) {
      fotoInputRef.current.value = "";
    }
    if (fotoPreviewRef.current) {
      URL.revokeObjectURL(fotoPreviewRef.current);
      fotoPreviewRef.current = "";
      setFotoPreview("");
    }
    setErro("");
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <label htmlFor="usuario-name">Nome</label>
      <input
        type="text"
        id="usuario-name"
        name="name"
        value={formData.name || ""}
        onChange={handleChange}
        required
      />

      <label htmlFor="usuario-email">Email</label>
      <input
        type="email"
        id="usuario-email"
        name="email"
        value={formData.email || ""}
        onChange={handleChange}
        required
      />

      <label htmlFor="usuario-password">Senha</label>
      <input
        type="password"
        id="usuario-password"
        name="password"
        value={formData.password || ""}
        onChange={handleChange}
        required={modo === "create"}
      />

      <label htmlFor="usuario-foto">Foto</label>
      <input
        ref={fotoInputRef}
        type="file"
        id="usuario-foto"
        name="foto"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        onChange={handleFotoChange}
        disabled={salvando}
      />
      {formData.foto && <p>{formData.foto.name}</p>}
      {fotoPreview && (
        <img
          src={fotoPreview}
          alt="Prévia da foto selecionada"
          className="usuario-foto-preview"
        />
      )}

      {erro && <p role="alert" className="form-error">{erro}</p>}

      <div className="form-actions">
        <button
          type="submit"
          className="atalho-btn verde"
          disabled={salvando}
        >
          <FaSave /> {salvando ? "Salvando..." : "Salvar"}
        </button>
        <button
          type="button"
          className="atalho-btn vermelho"
          onClick={handleReset}
          disabled={salvando}
        >
          <FaTrash /> {modo === "edit" ? "Desfazer alterações" : "Limpar formulário"}
        </button>
      </div>
    </form>
  );
}
