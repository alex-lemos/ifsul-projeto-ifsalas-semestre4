import { FaChevronLeft, FaUserCircle } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { NavLink } from "react-router";
import { useAuth } from "../../contexts/Auth";
import logo from "../../assets/img/logo.png";
import "./Sidebar.css";

export default function Sidebar({ open, onClose }) {
  const { usuario, logout } = useAuth();

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      {open && (
        <button
          className="close-btn"
          onClick={onClose}
          aria-label="Fechar menu"
        >
          <FaChevronLeft />
        </button>
      )}

      <img src={logo} alt="Logo IFSALAS" className="logo" />

      <nav>
        <ul>
          <li><NavLink to="/" end>Início</NavLink></li>
          <li><NavLink to="/solicitacoes">Solicitações</NavLink></li>
          {usuario?.is_admin && (
            <>
              <li><NavLink to="/salas">Salas e Laboratórios</NavLink></li>
              <li><NavLink to="/departamentos">Departamentos</NavLink></li>
              <li><NavLink to="/usuarios">Usuários</NavLink></li>
            </>
          )}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          {usuario?.foto ? (
            <img src={usuario.foto} alt={usuario.name} className="user-avatar" />
          ) : (
            <FaUserCircle className="user-avatar" />
          )}
          <span className="user-name">{usuario?.name || "Usuário"}</span>
        </div>
        <button className="logout-btn" onClick={logout} data-tooltip="Sair">
          <FiLogOut />
        </button>
      </div>
    </aside>
  );
}
