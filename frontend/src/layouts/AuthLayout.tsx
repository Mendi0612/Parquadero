import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div>
      {/* Aquí no ponemos Navbar */}
      <Outlet /> {/* Renderiza la ruta hija */}
    </div>
  );
}

export default AuthLayout;
