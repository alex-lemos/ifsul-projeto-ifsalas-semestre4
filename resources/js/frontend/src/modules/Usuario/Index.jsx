import { useState } from "react";
import { FaClipboardList } from "react-icons/fa";

import Modal from "../../components/Modal/Modal.jsx";
import { useDados } from "../../contexts/Dados/index.js";
import ModalCreateUsuario from "./ModalCreate.jsx";
import ModalDeleteUsuario from "./ModalDelete.jsx";
import ModalEditUsuario from "./ModalEdit.jsx";
import ModalShowUsuario from "./ModalShow.jsx";

export default function UsuariosIndex() {
  const { usuarios } = useDados();
  const [filtros, setFiltros] = useState({ nome: "", tipo: "" });
  const [pagina, setPagina] = useState(1);
  const [usuarioSelecionado, setUsuarioSelecionado] = useState(null);
  const [showModalCreate, setShowModalCreate] = useState(false);
  const [modalUsuarioAtivo, setModalUsuarioAtivo] = useState(null);
  const itensPorPagina = 10;
  const usuarioSelecionadoAtual =
    usuarios.find(
      (usuario) => String(usuario.id) === String(usuarioSelecionado?.id),
    ) ?? usuarioSelecionado;

  const usuariosFiltrados = usuarios.filter((u) => {
    return (
      (filtros.nome === "" ||
        String(u.name ?? "")
          .toLowerCase()
          .includes(filtros.nome.toLowerCase())) &&
      (filtros.tipo === "" || u.is_admin === (filtros.tipo === "admin" ? true : false))
    );
  });

  const usuariosOrdenados = [...usuariosFiltrados].sort((a, b) =>
    String(a.name ?? "").localeCompare(String(b.name ?? ""), "pt-BR", {
      sensitivity: "base",
    }),
  );

  // paginação
  const totalPaginas = Math.ceil(usuariosOrdenados.length / itensPorPagina);
  const inicio = (pagina - 1) * itensPorPagina;
  const fim = inicio + itensPorPagina;
  const usuariosPagina = usuariosOrdenados.slice(inicio, fim);

  const limparFiltros = () => {
    setFiltros({ nome: "", tipo: "" });
    setPagina(1);
  };

  return (
    <div className="inicio-page">
      <h1>Gerenciar Usuários</h1>

      <div className="conteudo-wrapper">
        {/* Atalhos */}
        <div className="card atalhos">
          <h2>Atalhos:</h2>
          <div className="atalhos-buttons">
            <button
              type="button"
              className="atalho-btn"
              onClick={() => setShowModalCreate(true)}
            >
              <FaClipboardList /> Novo Usuário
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
                placeholder="Nome do usuário"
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
                <option value="">Tipo de usuário</option>
                <option value="admin">Administrador</option>
                <option value="usuario">Usuário</option>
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
                  <th>Nome</th>
                  <th>Email</th>
                  <th>Tipo</th>
                </tr>
              </thead>
              <tbody>
                {usuariosPagina.map((u) => (
                  <tr
                    key={u.id}
                    tabIndex={0}
                    onClick={() => {
                      setUsuarioSelecionado(u);
                      setModalUsuarioAtivo("show");
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setUsuarioSelecionado(u);
                        setModalUsuarioAtivo("show");
                      }
                    }}
                  >
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.is_admin ? "Administrador" : "Usuário"}</td>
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

      {modalUsuarioAtivo === "show" && usuarioSelecionadoAtual && (
        <ModalShowUsuario
          usuario={usuarioSelecionadoAtual}
          close={() => setModalUsuarioAtivo(null)}
          edit={() => setModalUsuarioAtivo("edit")}
          remove={() => setModalUsuarioAtivo("delete")}
        />
      )}
      {modalUsuarioAtivo === "edit" && usuarioSelecionadoAtual && (
        <Modal
          title="Editar Usuário"
          close={() => setModalUsuarioAtivo(null)}
        >
          <ModalEditUsuario
            usuario={usuarioSelecionadoAtual}
            back={() => setModalUsuarioAtivo("show")}
            close={() => setModalUsuarioAtivo(null)}
          />
        </Modal>
      )}
      {modalUsuarioAtivo === "delete" && usuarioSelecionadoAtual && (
        <Modal
          title="Excluir Usuário"
          close={() => setModalUsuarioAtivo(null)}
        >
          <ModalDeleteUsuario
            usuario={usuarioSelecionadoAtual}
            back={() => setModalUsuarioAtivo("show")}
            close={() => setModalUsuarioAtivo(null)}
          />
        </Modal>
      )}
      {showModalCreate && (
        <ModalCreateUsuario close={() => setShowModalCreate(false)} />
      )}
    </div>
  );
}
