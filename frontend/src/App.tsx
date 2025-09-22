import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./routes/Login";
import Registros from "./routes/Registros";
import Cursos from "./routes/Cursos";
import CursosCompletados from "./routes/CursosCompletados";
import Home from "./routes/Home";
import Inicio from "./routes/Inicio";
import Insignias from "./routes/insignias";
import AuthLayout from "./layouts/AuthLayout";
import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas sin Navbar */}
        <Route element={<AuthLayout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registros />} />
        </Route>

        {/* Rutas con Navbar */}
        <Route element={<MainLayout />}>
          <Route path="/Insignias" element={<Insignias/>}></Route>
          <Route path="/home" element={<Home />} />
          <Route path="/cursos" element={<Cursos />} />
          <Route path="/cursos-completados" element={<CursosCompletados />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
