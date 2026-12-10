import { Outlet } from "react-router";

export default function PublicLayout() {
  return (
    <div className="public-layout">
        {/* Aqui o React Router vai renderizar Login ou Cadastro */}
        <Outlet />
    </div>
  );
};
