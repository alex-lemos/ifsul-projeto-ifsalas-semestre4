import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  FaClipboardList,
  FaDoorOpen,
  FaFlask,
  FaUsers,
  FaBuilding,
} from "react-icons/fa";

import { useDados } from "../../contexts/Dados";
import { useAuth } from "../../contexts/Auth";
import { getResumoSolicitacoes } from "../../services/solicitacaoService";

export default function Inicio() {
  const { usuario } = useAuth();
  const { usuarios, salas, departamentos } = useDados();
  const [resumoSolicitacoes, setResumoSolicitacoes] = useState(null);
  const [carregandoSolicitacoes, setCarregandoSolicitacoes] = useState(true);
  const [erroSolicitacoes, setErroSolicitacoes] = useState("");

  useEffect(() => {
    let cancelado = false;

    const carregarResumoSolicitacoes = async () => {
      try {
        const response = await getResumoSolicitacoes();
        const resumo = response?.data ?? response;
        const totalSolicitacoes = Number(resumo?.total_solicitacoes);
        const totalPendentes = Number(resumo?.total_pendentes);

        if (
          !Number.isFinite(totalSolicitacoes) ||
          !Number.isFinite(totalPendentes)
        ) {
          throw new Error("A API retornou um resumo de solicitações inválido.");
        }

        if (!cancelado) {
          setResumoSolicitacoes({
            totalSolicitacoes,
            totalPendentes,
          });
          setErroSolicitacoes("");
        }
      } catch (error) {
        if (!cancelado) {
          setErroSolicitacoes(
            error.response?.data?.message ||
              error.message ||
              "Não foi possível carregar as solicitações.",
          );
        }
      } finally {
        if (!cancelado) setCarregandoSolicitacoes(false);
      }
    };

    carregarResumoSolicitacoes();

    return () => {
      cancelado = true;
    };
  }, []);

  // métricas
  const totalUsuarios = usuarios.length;
  const totalDepartamentos = departamentos.length;
  const totalSalas = salas.filter((s) => s.tipo_sala === "SALA").length;
  const totalLabs = salas.filter((s) => s.tipo_sala === "LAB").length;

  return (
    <div className="inicio-page">
      <h1>Início</h1>

      <div className="conteudo-wrapper">
        {/* Atalhos */}
        <div className="card atalhos">
          <h2>Atalhos:</h2>
          <div className="atalhos-buttons">
            <Link to="/solicitacoes" className="atalho-btn verde">
              <FaClipboardList /> Visualizar Solicitações
            </Link>
          </div>
        </div>

        {/* Conteúdo principal */}
        <div className="conteudo">
          {erroSolicitacoes && (
            <p role="alert">
              Não foi possível carregar as métricas de solicitações.{" "}
              {erroSolicitacoes}
            </p>
          )}

          {/* Destaque */}
          <div className="cards">
            <div className="card">
              <div className="icon amarelo">
                <FaClipboardList />
              </div>
              <h3>Solicitações Pendentes</h3>
              <span className="valor">
                {carregandoSolicitacoes
                  ? "..."
                  : erroSolicitacoes
                    ? "—"
                    : resumoSolicitacoes.totalPendentes}
              </span>
            </div>
            <div className="card">
              <div className="icon">
                <FaClipboardList />
              </div>
              <h3>Total de Solicitações</h3>
              <span className="valor">
                {carregandoSolicitacoes
                  ? "..."
                  : erroSolicitacoes
                    ? "—"
                    : resumoSolicitacoes.totalSolicitacoes}
              </span>
            </div>
          </div>

          {/* Cards de métricas */}
          <div className="cards">
            <div className="card">
              <div className="icon azul">
                <FaDoorOpen />
              </div>
              <h3>Salas</h3>
              <span className="valor">{totalSalas}</span>
            </div>
            <div className="card">
              <div className="icon azul">
                <FaFlask />
              </div>
              <h3> Laboratórios</h3>
              <span className="valor">{totalLabs}</span>
            </div>
            <div className="card">
              <div className="icon azul">
                <FaBuilding />
              </div>
              <h3>Departamentos</h3>
              <span className="valor">{totalDepartamentos}</span>
            </div>
            {usuario.is_admin && (
            <div className="card">
              <div className="icon azul">
                <FaUsers />
              </div>
              <h3>Usuários</h3>
              <span className="valor">{totalUsuarios}</span>
            </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
