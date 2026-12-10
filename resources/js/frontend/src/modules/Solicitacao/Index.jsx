import { useState, useEffect, useRef } from "react";
import { FaClipboardList } from "react-icons/fa";
import Modal from "../../components/Modal/Modal.jsx";
import { useDados } from "../../contexts/Dados/index.js";
import {
  filterSolicitacoes,
  getSolicitacoes,
} from "../../services/solicitacaoService.js";
import CreateSolicitacao from "./ModalCreate.jsx";
import DeleteSolicitacao from "./ModalDelete.jsx";
import EditSolicitacao from "./ModalEdit.jsx";
import ShowSolicitacao from "./ModalShow.jsx";

function formatarData(data) {
  if (!data) return "—";

  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

export default function SolicitacoesIndex() {
  const { departamentos, salas } = useDados();
  const [solicitacoes, setSolicitacoes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [urlPagina, setUrlPagina] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [solicitacaoSelecionada, setSolicitacaoSelecionada] = useState(null);
  const [showModalCreate, setShowModalCreate] = useState(false);
  const [modalSolicitacaoAtivo, setModalSolicitacaoAtivo] = useState(null);
  const [paginacao, setPaginacao] = useState({
    currentPage: 1,
    lastPage: 1,
    total: 0,
    prev: null,
    next: null,
  });
  const [filtros, setFiltros] = useState({
    status: "",
    solicitante: "",
    departamento: "",
    sala: "",
  });
  const solicitacaoSelecionadaAtual =
    solicitacoes.find(
      (solicitacao) =>
        String(solicitacao.id) === String(solicitacaoSelecionada?.id),
    ) ?? solicitacaoSelecionada;

  // refs para filtros
  const statusRef = useRef();
  const solicitanteRef = useRef();
  const departamentoRef = useRef();
  const salaRef = useRef();

  useEffect(() => {
    let cancelado = false;

    const carregar = async () => {
      setCarregando(true);
      setErro("");

      try {
        const possuiFiltros = Object.values(filtros).some(Boolean);
        const params = {
          ...Object.fromEntries(
            Object.entries(filtros).filter(([, valor]) => valor !== ""),
          ),
          perPage: 10,
        };
        const paginaSolicitada = urlPagina
          ? new URL(urlPagina, window.location.origin).searchParams.get("page")
          : null;
        const response = possuiFiltros
          ? await filterSolicitacoes({
              ...params,
              ...(paginaSolicitada ? { page: paginaSolicitada } : {}),
            })
          : await getSolicitacoes({
              ...params,
              ...(paginaSolicitada ? { page: paginaSolicitada } : {}),
            });
        const lista = response?.data;
        const meta = response?.meta;
        const links = response?.links;

        if (
          !Array.isArray(lista) ||
          !meta ||
          !links ||
          !Number.isInteger(meta.current_page) ||
          !Number.isInteger(meta.last_page)
        ) {
          throw new Error("A API retornou uma paginação de solicitações inválida.");
        }

        if (!cancelado) {
          setSolicitacoes(lista);
          setPaginacao({
            currentPage: meta.current_page,
            lastPage: meta.last_page,
            total: meta.total,
            prev: links.prev,
            next: links.next,
          });
        }
      } catch (error) {
        if (!cancelado) {
          setErro(
            error.response?.data?.message ||
              error.message ||
              "Não foi possível carregar as solicitações.",
          );
        }
      } finally {
        if (!cancelado) setCarregando(false);
      }
    };

    carregar();

    return () => {
      cancelado = true;
    };
  }, [urlPagina, filtros, refreshKey]);

  const solicitacoesOrdenadas = [...solicitacoes].sort(
    (a, b) =>
      String(b.data_solicitacao ?? "").localeCompare(
        String(a.data_solicitacao ?? ""),
      ) || Number(b.id) - Number(a.id),
  );

  const aplicarFiltros = () => {
    setFiltros({
      status: statusRef.current.value,
      solicitante: solicitanteRef.current.value,
      departamento: departamentoRef.current.value,
      sala: salaRef.current.value,
    });
    setUrlPagina(null);
  };

  const limparFiltros = () => {
    statusRef.current.value = "";
    solicitanteRef.current.value = "";
    departamentoRef.current.value = "";
    salaRef.current.value = "";
    setFiltros({ status: "", solicitante: "", departamento: "", sala: "" });
    setUrlPagina(null);
  };

  const handleSolicitacaoExcluida = () => {
    setModalSolicitacaoAtivo(null);

    if (solicitacoes.length === 1 && paginacao.prev) {
      setUrlPagina(paginacao.prev);
      return;
    }

    setRefreshKey((atual) => atual + 1);
  };

  return (
    <div className="inicio-page">
      <h1>Gerenciar Solicitações</h1>

      <div className="conteudo-wrapper">
        {/* Atalhos */}
        <div className="card atalhos">
          <h2>Atalhos:</h2>
          <div className="atalhos-buttons">
            <button
              type="button"
              onClick={() => setShowModalCreate(true)}
              className="atalho-btn verde"
            >
              <FaClipboardList /> Nova Solicitação
            </button>
          </div>
        </div>

        <div className="conteudo">
          {/* Filtros */}
          <div className="card filtros">
            <h2>Filtros:</h2>
            <div className="filtros-form">
              <input
                type="text"
                ref={solicitanteRef}
                placeholder="Solicitante"
                defaultValue=""
              />

              <select ref={departamentoRef} defaultValue="">
                <option value="">Departamento</option>
                {[...departamentos]
                  .sort((a, b) =>
                    String(a.nome ?? "").localeCompare(
                      String(b.nome ?? ""),
                      "pt-BR",
                      { sensitivity: "base" },
                    ),
                  )
                  .map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.nome}
                    </option>
                  ))}
              </select>

              <select ref={salaRef} defaultValue="">
                <option value="">Sala/Lab</option>
                {salas.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.numero}
                  </option>
                ))}
              </select>

              <select ref={statusRef} defaultValue="">
                <option value="">Status</option>
                <option value="PENDENTE">Pendente</option>
                <option value="CONCLUIDO">Concluído</option>
                <option value="CANCELADO">Cancelado</option>
              </select>

              <button onClick={aplicarFiltros} className="atalho-btn">
                Aplicar
              </button>
              <button onClick={limparFiltros} className="atalho-btn">
                Limpar
              </button>
            </div>
          </div>

          {/* Tabela */}
          <div className="card">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Solicitante</th>
                  <th>Departamentos</th>
                  <th>Salas</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {carregando ? (
                  <tr>
                    <td colSpan="5">Carregando solicitações...</td>
                  </tr>
                ) : erro ? (
                  <tr>
                    <td colSpan="5" role="alert">
                      {erro}
                    </td>
                  </tr>
                ) : solicitacoesOrdenadas.length === 0 ? (
                  <tr>
                    <td colSpan="5">Nenhuma solicitação encontrada.</td>
                  </tr>
                ) : (
                  solicitacoesOrdenadas.map((s) => (
                    <tr
                      key={s.id}
                      tabIndex={0}
                      onClick={() => {
                        setSolicitacaoSelecionada(s);
                        setModalSolicitacaoAtivo("show");
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSolicitacaoSelecionada(s);
                          setModalSolicitacaoAtivo("show");
                        }
                      }}
                    >
                      <td>{formatarData(s.data_solicitacao)}</td>
                      <td>{s.solicitante || "N/A"}</td>
                      <td>
                        {s.departamentos
                          ?.map((departamento) => departamento.nome)
                          .filter(Boolean)
                          .join(", ") || "N/A"}
                      </td>
                      <td>
                        {s.salas
                          ?.map((sala) => sala.numero)
                          .filter((numero) => numero != null && numero !== "")
                          .join(", ") || "N/A"}
                      </td>
                      <td>
                        <span
                          className={`status status-solicitacao ${String(
                            s.status ?? "",
                          ).toLowerCase()}`}
                        >
                          {s.status || "N/A"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Paginação */}
          <div className="paginacao">
            <button
              disabled={!paginacao.prev || carregando}
              onClick={() => setUrlPagina(paginacao.prev)}
            >
              Anterior
            </button>
            <span>
              Página {paginacao.currentPage} de {paginacao.lastPage}
            </span>
            <button
              disabled={!paginacao.next || carregando}
              onClick={() => setUrlPagina(paginacao.next)}
            >
              Próxima
            </button>
          </div>
        </div>
      </div>

      {modalSolicitacaoAtivo === "show" && solicitacaoSelecionadaAtual && (
        <ShowSolicitacao
          solicitacao={solicitacaoSelecionadaAtual}
          close={() => setModalSolicitacaoAtivo(null)}
          edit={() => setModalSolicitacaoAtivo("edit")}
          remove={() => setModalSolicitacaoAtivo("delete")}
        />
      )}
      {modalSolicitacaoAtivo === "edit" && solicitacaoSelecionadaAtual && (
        <Modal
          title="Editar Solicitação"
          close={() => setModalSolicitacaoAtivo(null)}
        >
          <EditSolicitacao
            solicitacao={solicitacaoSelecionadaAtual}
            back={() => setModalSolicitacaoAtivo("show")}
            close={() => setModalSolicitacaoAtivo(null)}
            onUpdated={() => {
              setModalSolicitacaoAtivo("show");
              setRefreshKey((atual) => atual + 1);
            }}
          />
        </Modal>
      )}
      {modalSolicitacaoAtivo === "delete" && solicitacaoSelecionadaAtual && (
        <Modal
          title="Excluir Solicitação"
          close={() => setModalSolicitacaoAtivo(null)}
        >
          <DeleteSolicitacao
            solicitacao={solicitacaoSelecionadaAtual}
            back={() => setModalSolicitacaoAtivo("show")}
            close={() => setModalSolicitacaoAtivo(null)}
            onDeleted={handleSolicitacaoExcluida}
          />
        </Modal>
      )}
      {showModalCreate && (
        <CreateSolicitacao
          close={() => setShowModalCreate(false)}
          onCreated={() => {
            setShowModalCreate(false);
            setUrlPagina(null);
            setRefreshKey((atual) => atual + 1);
          }}
        />
      )}
    </div>
  );
}
