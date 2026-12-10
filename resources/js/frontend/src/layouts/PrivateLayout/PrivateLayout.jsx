import { useState } from "react";
import { Outlet } from "react-router";
import { FaChevronRight } from "react-icons/fa";
import "./PrivateLayout.css";

import Sidebar from "../../components/Sidebar/Sidebar";

export default function PrivateLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="private-layout">
      {/* Sidebar */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Botão lateral aparece só quando fechado */}
      {!sidebarOpen && (
        <button
          className="sidebar-toggle"
          onClick={() => setSidebarOpen(true)}
          aria-label="Abrir menu"
        >
          <FaChevronRight />
        </button>
      )}

      {/* Área principal */}
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
