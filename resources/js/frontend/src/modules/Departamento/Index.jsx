import { useState } from "react";
import { FaClipboardList } from "react-icons/fa";

import Modal from "../../components/Modal/Modal.jsx";
import { useDados } from "../../contexts/Dados/index.js";
import ModalCreateDepartamento from "./ModalCreate.jsx";
import ModalDeleteDepartamento from "./ModalDelete.jsx";
import ModalEditDepartamento from "./ModalEdit.jsx";
import ModalShowDepartamento from "./ModalShow.jsx";

export default function DepartamentosIndex() {
  const { departamentos } = useDados();
  const [filtros, setFiltros] = useState({ nome: "" });
  const [pagina, setPagina] = useState(1);
  const [departamentoSelecionado, setDepartamentoSelecionado] = useState(null);
  const [showModalCreate, setShowModalCreate] = useState(false);
  const [modalDepartamentoAtivo, setModalDepartamentoAtivo] = useState(null);
  const itensPorPagina = 10;
  const departamentoSelecionadoAtual =
    departamentos.find(
      (departamento) =>
        String(departamento.id) === String(departamentoSelecionado?.id),
    ) ?? departamentoSelecionado;

  const departamentosFiltrados = departamentos.filter((d) => {
    return (
      filtros.nome === "" ||
      String(d.nome ?? "")
        .toLowerCase()
        .includes(filtros.nome.toLowerCase())
    );
  });

  const departamentosOrdenados = [...departamentosFiltrados].sort((a, b) =>
    String(a.nome ?? "").localeCompare(String(b.nome ?? ""), "pt-BR", {
      sensitivity: "base",
    }),
  );

  // paginação
  const totalPaginas = Math.ceil(
    departamentosOrdenados.length / itensPorPagina,
  );
  const inicio = (pagina - 1) * itensPorPagina;
  const fim = inicio + itensPorPagina;
  const departamentosPagina = departamentosOrdenados.slice(inicio, fim);

  const limparFiltros = () => {
    setFiltros({ nome: "" });
    setPagina(1);
  };

  return (
    <div className="inicio-page">
      <h1>Gerenciar Departamentos</h1>

      <div className="conteudo-wrapper">
        {/* Atalhos */}
        <div className="card atalhos">
          <h2>Atalhos:</h2>
          <div className="atalhos-buttons">
            <button
              type="button"
              className="atalho-btn verde"
              onClick={() => setShowModalCreate(true)}
            >
              <FaClipboardList /> Novo Departamento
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
                placeholder="Nome do departamento"
                value={filtros.nome}
                onChange={(event) => {
                  setFiltros({ nome: event.target.value });
                  setPagina(1);
                }}
              />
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
                  <th>Departamento</th>
                  <th>Email</th>
                  <th>Telefone</th>
                </tr>
              </thead>
              <tbody>
                {departamentosPagina.map((d) => (
                  <tr
                    key={d.id}
                    tabIndex={0}
                    onClick={() => {
                      setDepartamentoSelecionado(d);
                      setModalDepartamentoAtivo("show");
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setDepartamentoSelecionado(d);
                        setModalDepartamentoAtivo("show");
                      }
                    }}
                  >
                    <td>{d.nome}</td>
                    <td>{d.email || "—"}</td>
                    <td>{d.telefone || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Paginação */}
          <div className="paginacao">
            <button
              disabled={pagina === 1}
              onClick={() => setPagina(pagina - 1)}
            >
              Anterior
            </button>
            <span>
              Página {pagina} de {totalPaginas}
            </span>
            <button
              disabled={pagina === totalPaginas}
              onClick={() => setPagina(pagina + 1)}
            >
              Próxima
            </button>
          </div>
        </div>
      </div>

      {modalDepartamentoAtivo === "show" && departamentoSelecionadoAtual && (
        <ModalShowDepartamento
          departamento={departamentoSelecionadoAtual}
          close={() => setModalDepartamentoAtivo(null)}
          edit={() => setModalDepartamentoAtivo("edit")}
          remove={() => setModalDepartamentoAtivo("delete")}
        />
      )}
      {modalDepartamentoAtivo === "edit" && departamentoSelecionadoAtual && (
        <Modal
          title="Editar Departamento"
          close={() => setModalDepartamentoAtivo(null)}
        >
          <ModalEditDepartamento
            departamento={departamentoSelecionadoAtual}
            back={() => setModalDepartamentoAtivo("show")}
            close={() => setModalDepartamentoAtivo(null)}
          />
        </Modal>
      )}
      {modalDepartamentoAtivo === "delete" && departamentoSelecionadoAtual && (
        <Modal
          title="Excluir Departamento"
          close={() => setModalDepartamentoAtivo(null)}
        >
          <ModalDeleteDepartamento
            departamento={departamentoSelecionadoAtual}
            back={() => setModalDepartamentoAtivo("show")}
            close={() => setModalDepartamentoAtivo(null)}
          />
        </Modal>
      )}
      {showModalCreate && (
        <ModalCreateDepartamento close={() => setShowModalCreate(false)} />
      )}
    </div>
  );
}
