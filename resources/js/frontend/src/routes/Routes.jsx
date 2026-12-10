import { Routes, Route, Navigate } from 'react-router'

import { useAuth } from '../contexts/Auth'
import AdminRoute from "./AdminRoute";

import PublicLayout from '../layouts/PublicLayout/PublicLayout'
import PrivateLayout from '../layouts/PrivateLayout/PrivateLayout'

// páginas principais
import Inicio from "../pages/Inicio/Inicio";
import Login from "../pages/Login/Login";
// import Cadastro from "../pages/Cadastro/Cadastro";

// módulos
import SalasIndex from "../modules/Sala/Index";
import DepartamentosIndex from "../modules/Departamento/Index";
import UsuariosIndex from "../modules/Usuario/Index";
import SolicitacoesIndex from "../modules/Solicitacao/Index";

export default function AppRoutes() {
  const { usuario, carregando, erroVerificacao } = useAuth();

  if (carregando) {
    return <p role="status">Verificando sessão...</p>;
  }

  // Se houver um erro de verificação, exibe uma mensagem de erro
  const isAuthenticated = Boolean(usuario);
  const mensagemErro = erroVerificacao?.response?.data?.message || erroVerificacao?.message;

  return (
    <>
      {mensagemErro && (
        <p role="alert">
          Não foi possível verificar a sessão. {mensagemErro}
        </p>
      )}
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/login" element={<Login />} />
          {/* <Route path="/cadastro" element={<Cadastro />} /> */}
        </Route>

        <Route element={isAuthenticated ? <PrivateLayout /> : <Navigate to="/login" />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/solicitacoes" element={<SolicitacoesIndex />} />

          <Route element={<AdminRoute />}>
            <Route path="/salas" element={<SalasIndex />} />
            <Route path="/departamentos" element={<DepartamentosIndex />} />
            <Route path="/usuarios" element={<UsuariosIndex />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}
