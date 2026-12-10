import { useEffect, useRef, useState } from "react";
import "./Cadastro.css";
import logo from "../../assets/img/logo.png";
import { createUser } from "../../services/userService";
import { tipoImagemPermitido } from "../../utils/validarImagem";

export default function CadastroIfSalas() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    confirmarEmail: "",
    senha: "",
    confirmarSenha: "",
    foto: null,
  });

  const [mensagem, setMensagem] = useState(""); // feedback
  const [enviando, setEnviando] = useState(false);
  const [fotoPreview, setFotoPreview] = useState("");
  const fotoInputRef = useRef(null);
  const fotoPreviewRef = useRef("");

  useEffect(() => {
    return () => {
      if (fotoPreviewRef.current) {
        URL.revokeObjectURL(fotoPreviewRef.current);
      }
    };
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMensagem("");
  };

  const handleFotoChange = (e) => {
    const arquivo = e.target.files?.[0] || null;
    if (fotoPreviewRef.current) {
      URL.revokeObjectURL(fotoPreviewRef.current);
    }

    fotoPreviewRef.current = "";
    setFotoPreview("");
    setForm((atual) => ({ ...atual, foto: null }));

    if (!arquivo) {
      return;
    }

    if (!tipoImagemPermitido(arquivo)) {
      e.target.value = "";
      setMensagem("❌ Formato inválido. Selecione uma imagem JPG, PNG ou WEBP.");
      return;
    }

    const urlTemporaria = URL.createObjectURL(arquivo);
    fotoPreviewRef.current = urlTemporaria;
    setFotoPreview(urlTemporaria);
    setForm((atual) => ({ ...atual, foto: arquivo }));
    setMensagem("");
  };

  const limparFoto = () => {
    if (fotoInputRef.current) {
      fotoInputRef.current.value = "";
    }
    if (fotoPreviewRef.current) {
      URL.revokeObjectURL(fotoPreviewRef.current);
      fotoPreviewRef.current = "";
    }
    setFotoPreview("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem("");

    if (form.email.trim() !== form.confirmarEmail.trim()) {
      setMensagem("Os e-mails não coincidem!");
      return;
    }

    if (form.senha !== form.confirmarSenha) {
      setMensagem("As senhas não coincidem!");
      return;
    }

    setEnviando(true);

    try {
      await createUser({
        name: form.nome.trim(),
        email: form.email.trim(),
        password: form.senha,
        foto: form.foto,
      });

      setMensagem("✅ Conta criada com sucesso! Você já pode fazer login.");
      limparFoto();
      setForm({
        nome: "",
        email: "",
        confirmarEmail: "",
        senha: "",
        confirmarSenha: "",
        foto: null,
      });
    } catch (error) {
      const errosValidacao = error.response?.data?.errors;
      const primeiroErroValidacao = errosValidacao
        ? Object.values(errosValidacao).flat()[0]
        : null;
      const mensagemErro =
        error.response?.data?.message ||
        primeiroErroValidacao ||
        error.message ||
        "Tente novamente.";

      setMensagem(`❌ Erro ao cadastrar usuário: ${mensagemErro}`);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="cadastro-page">
      <div className="form-container">
        {/* Logo */}
        <div className="cadastro-logo">
          <img src={logo} alt="Logo IFSalas" />
        </div>

        <h1>Criar nova conta</h1>

        <form onSubmit={handleSubmit}>
          <label>
            Nome
            <input
              type="text"
              name="nome"
              placeholder="Ex.: Maria da Silva"
              value={form.nome}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            E-mail
            <input
              type="email"
              name="email"
              placeholder="seu@email.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Confirmar E-mail
            <input
              type="email"
              name="confirmarEmail"
              placeholder="repita seu e-mail"
              value={form.confirmarEmail}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Senha de Acesso
            <input
              type="password"
              name="senha"
              placeholder="Mínimo 6 dígitos"
              value={form.senha}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Confirmar Senha
            <input
              type="password"
              name="confirmarSenha"
              placeholder="Repita a senha"
              value={form.confirmarSenha}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Foto
            <input
              ref={fotoInputRef}
              type="file"
              name="foto"
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              onChange={handleFotoChange}
              disabled={enviando}
            />
          </label>
          {form.foto && <p>{form.foto.name}</p>}
          {fotoPreview && (
            <img
              src={fotoPreview}
              alt="Prévia da foto selecionada"
              className="usuario-foto-preview"
            />
          )}

          {mensagem && (
            <p className={mensagem.startsWith("✅") ? "form-success" : "form-error"}>
              {mensagem}
            </p>
          )}

          <div className="form-actions">
            <button type="submit" className="primary" disabled={enviando}>
              {enviando ? "Criando conta..." : "Criar Minha Conta"}
            </button>
          </div>
        </form>

        <p className="login-link">
          Já tem uma conta? <a href="/login">Fazer login</a>
        </p>
      </div>
    </div>
  );
}
