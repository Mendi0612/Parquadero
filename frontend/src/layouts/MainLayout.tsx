import { Outlet } from "react-router-dom";
import Navbar from "../componentes/navbar";

function MainLayout() {
  return (
    <div>
      <Navbar /> {/* Navbar siempre visible */}
      <div className="container mt-4">
        <Outlet /> {/* Renderiza la ruta hija */}
      </div>
    </div>
  );
}

export default MainLayout;
