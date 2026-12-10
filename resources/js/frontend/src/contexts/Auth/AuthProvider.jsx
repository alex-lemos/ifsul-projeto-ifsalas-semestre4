//  CONTEXTO DE AUTENTICAÇÃO

import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

import { 
  login as loginService,
  logout as logoutService,
  getUser as getUserService,
} from "../../services/authService";

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erroVerificacao, setErroVerificacao] = useState(null);

  // Verifica se o usuário está autenticado ao montar o componente
  useEffect(() => {
    // Variável para controlar se o componente ainda está montado
    let ativo = true;

    // Função para verificar a sessão do usuário
    async function verificarSessao() {
      try {
        const response = await getUserService();
        const usuarioAutenticado = response?.data ?? response;

        if (!usuarioAutenticado || typeof usuarioAutenticado !== "object") {
          throw new Error("A API não retornou os dados do usuário autenticado.");
        }

        if (ativo) setUsuario(usuarioAutenticado);
      } catch (error) {
        if (!ativo) return;

        if (error.response?.status !== 401) {
          setErroVerificacao(error);
        }
        setUsuario(null);
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    verificarSessao();

    // Limpeza do efeito para evitar atualizações de estado em componentes desmontados
    return () => {
      ativo = false;
    };
  }, []);

  // Função de login
  async function login(email, password) {
    await loginService(email, password);

    const response = await getUserService();
    const usuarioAutenticado = response?.data ?? response;

    if (!usuarioAutenticado || typeof usuarioAutenticado !== "object") {
      throw new Error("A API não retornou os dados do usuário autenticado.");
    }

    setUsuario(usuarioAutenticado);
    setErroVerificacao(null);
    return usuarioAutenticado;
  }

  // Função de logout
  async function logout() {
    await logoutService();
    setUsuario(null);
  }

  // Provedor de contexto
  return (
    <AuthContext.Provider
      value={{ usuario, login, logout, carregando, erroVerificacao }}
    >
      {children}
    </AuthContext.Provider>
  );
}