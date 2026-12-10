// src/modules/Login/Login.jsx
import { useState } from "react";
import { useAuth } from "../../contexts/Auth";
import { useNavigate } from "react-router";
import "./Login.css";
import logoIfSalas from "../../assets/img/logo.png";

export default function LoginIfSalas() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro("");
    setEnviando(true);

    try {
      await login(email, senha);
      navigate("/");
    } catch (err) {
      setErro(err.response?.data?.message || err.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="login-page">
      {/* Lado esquerdo - institucional */}
      <div className="login-info-side">
        <div className="login-info-content">
          <img src={logoIfSalas} alt="Logo IFSalas" className="login-logo" />
          <p className="slogan">ORGANIZAÇÃO PARA O ESPAÇO ACADÊMICO</p>
          <ul className="features">
            <li>✔ Reservas e solicitações</li>
            <li>✔ Controle de salas</li>
            <li>✔ Departamentos</li>
            <li>✔ Usuários</li>
          </ul>
        </div>
      </div>

      {/* Lado direito - formulário */}
      <div className="login-form-side">
        <div className="form-container">
          <h2 className="login-title">Acesse o sistema</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="email">E-mail</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Digite seu e-mail"
              required
            />

            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Digite sua senha"
              required
            />

            {erro && <p className="form-error">{erro}</p>}

            <div className="form-actions">
              <button type="submit" className="primary" disabled={enviando}>
                {enviando ? "Entrando..." : "Entrar"}
              </button>
            </div>
          </form>

          <div className="login-extra">
            <p>
              {/* Não tem conta? <a href="/cadastro">Cadastre-se</a> */}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
