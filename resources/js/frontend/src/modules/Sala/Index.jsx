import { useState } from "react";
import { FaClipboardList } from "react-icons/fa";

import Modal from "../../components/Modal/Modal.jsx";
import { useDados } from "../../contexts/Dados/index.js";
import ModalCreateSala from "./ModalCreate.jsx";
import ModalDeleteSala from "./ModalDelete.jsx";
import ModalEditSala from "./ModalEdit.jsx";
import ModalShowSala from "./ModalShow.jsx";

export default function SalasIndex() {
  const { salas } = useDados();
  const [filtros, setFiltros] = useState({ nome: "", tipo: "" });
  const [pagina, setPagina] = useState(1);
  const [salaSelecionada, setSalaSelecionada] = useState(null);
  const [showModalCreate, setShowModalCreate] = useState(false);
  const [modalSalaAtivo, setModalSalaAtivo] = useState(null);
  const itensPorPagina = 10;
  const salaSelecionadaAtual =
    salas.find((sala) => String(sala.id) === String(salaSelecionada?.id)) ??
    salaSelecionada;

  // aplica filtros
  const salasFiltradas = salas.filter((s) => {
    return (
      (filtros.nome === "" ||
        String(s.nome ?? "")
          .toLowerCase()
          .includes(filtros.nome.toLowerCase())) &&
      (filtros.tipo === "" || s.tipo_sala === filtros.tipo)
    );
  });

  const salasOrdenadas = [...salasFiltradas].sort((a, b) =>
    String(a.numero ?? "").localeCompare(
      String(b.numero ?? ""),
      "pt-BR",
      { numeric: true, sensitivity: "base" },
    ),
  );

  // paginação
  const totalPaginas = Math.ceil(salasOrdenadas.length / itensPorPagina);
  const inicio = (pagina - 1) * itensPorPagina;
  const fim = inicio + itensPorPagina;
  const salasPagina = salasOrdenadas.slice(inicio, fim);

  const limparFiltros = () => {
    setFiltros({ nome: "", tipo: "" });
    setPagina(1);
  };

  return (
    <div className="inicio-page">
      <h1>Gerenciar Salas e Laboratórios</h1>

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
              <FaClipboardList /> Nova Sala/Lab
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
                placeholder="Nome da sala"
                value={filtros.nome}
                onChange={(event) => {
                  setFiltros((atual) => ({
                    ...atual,
                    nome: event.target.value,
                  }));
                  setPagina(1);
                }}
              />
              <select
                value={filtros.tipo}
                onChange={(event) => {
                  setFiltros((atual) => ({
                    ...atual,
                    tipo: event.target.value,
                  }));
                  setPagina(1);
                }}
              >
                <option value="">Tipo</option>
                <option value="SALA">Sala</option>
                <option value="LAB">Laboratório</option>
              </select>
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
                  <th>Número</th>
                  <th>Nome</th>
                  <th>Capacidade</th>
                  <th>Tipo</th>
                </tr>
              </thead>
              <tbody>
                {salasPagina.map((s) => (
                  <tr
                    key={s.id}
                    tabIndex={0}
                    onClick={() => {
                      setSalaSelecionada(s);
                      setModalSalaAtivo("show");
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSalaSelecionada(s);
                        setModalSalaAtivo("show");
                      }
                    }}
                  >
                    <td>{s.numero}</td>
                    <td>{s.nome || "—"}</td>
                    <td>{s.capacidade ?? "—"}</td>
                    <td>{s.tipo_sala}</td>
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

      {modalSalaAtivo === "show" && salaSelecionadaAtual && (
        <ModalShowSala
          sala={salaSelecionadaAtual}
          close={() => setModalSalaAtivo(null)}
          edit={() => setModalSalaAtivo("edit")}
          remove={() => setModalSalaAtivo("delete")}
        />
      )}
      {modalSalaAtivo === "edit" && salaSelecionadaAtual && (
        <Modal
          title="Editar Sala"
          close={() => setModalSalaAtivo(null)}
        >
          <ModalEditSala
            sala={salaSelecionadaAtual}
            back={() => setModalSalaAtivo("show")}
            close={() => setModalSalaAtivo(null)}
          />
        </Modal>
      )}
      {modalSalaAtivo === "delete" && salaSelecionadaAtual && (
        <Modal
          title="Excluir Sala"
          close={() => setModalSalaAtivo(null)}
        >
          <ModalDeleteSala
            sala={salaSelecionadaAtual}
            back={() => setModalSalaAtivo("show")}
            close={() => setModalSalaAtivo(null)}
          />
        </Modal>
      )}
      {showModalCreate && (
        <ModalCreateSala close={() => setShowModalCreate(false)} />
      )}
    </div>
  );
}
