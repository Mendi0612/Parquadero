import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./routes/Login";
import Registro from "./routes/Registros";
import Cursos from "./routes/Cursos";
import CursosCompletados from "./routes/CursosCompletados";
import Home from "./routes/Home";
import Inicio from "./routes/Inicio";
import Insignias from "./routes/insignias";
import PrivateRoute from "./componentes/PrivateRoute";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import CursoDetalle from "./routes/CursoDetalle";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas con AuthLayout */}
        <Route element={<AuthLayout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
        </Route>

        {/* 🔒 Rutas privadas con MainLayout (con Navbar) */}
        <Route element={<MainLayout />}>
          <Route
            path="/home"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />
          <Route
            path="/cursos"
            element={
              <PrivateRoute>
                <Cursos />
              </PrivateRoute>
            }
          />
          <Route
            path="/cursos/:id"
            element={
              <PrivateRoute>
                <CursoDetalle />
              </PrivateRoute>
            }
          />
          <Route
            path="/cursos-completados"
            element={
              <PrivateRoute>
                <CursosCompletados />
              </PrivateRoute>
            }
          />
          <Route
            path="/insignias"
            element={
              <PrivateRoute>
                <Insignias />
              </PrivateRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
