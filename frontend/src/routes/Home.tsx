import { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import CursoCard from "../componentes/CursoCard";
import { getProgresosByUsuario } from "../servicios/progresoService";
import { getCursos } from "../servicios/cursosService";
import type { Curso } from "../modelos/Curso";
import type { Progreso } from "../modelos/progreso";
import type { Usuario } from "../modelos/usuario";

function Home() {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [progresos, setProgresos] = useState<Progreso[]>([]);
  const [cursosRecomendados, setCursosRecomendados] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔄 función para cargar datos del usuario
  const cargarDatos = async (idUsuario: number) => {
    try {
      const [todosCursos, progresosUsuario] = await Promise.all([
        getCursos(),
        getProgresosByUsuario(idUsuario),
      ]);

      setProgresos(progresosUsuario);

      // IDs de cursos ya iniciados o completados
      const cursosUsuarioIds = progresosUsuario.map(
        (p) => p.tb_cursos.id_curso
      );

      // Filtrar cursos no iniciados
      const cursosNoIniciados = todosCursos.filter(
        (curso: Curso) => !cursosUsuarioIds.includes(curso.id_curso)
      );

      // Mezclar aleatoriamente y tomar 3
      const aleatorios = cursosNoIniciados
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);

      setCursosRecomendados(aleatorios);
    } catch (err) {
      console.error("❌ Error cargando datos:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const userData: Usuario | null = JSON.parse(
      localStorage.getItem("usuario") || "null"
    );
    setUsuario(userData);

    if (userData?.Id_usuario) {
      cargarDatos(userData.Id_usuario); // 👈 cada vez que Home se monte recarga
    } else {
      setLoading(false);
    }
  }, []); // 👈 se ejecuta siempre que entres a Home

  return (
    <Container className="mt-4">
      <h2 className="mb-4">
        👋 Hola {usuario?.Nombre || "invitado"} ¿Qué quieres aprender hoy?
      </h2>

      {/* Cursos iniciados */}
      <h4 className="mb-3">📚 Tus cursos en progreso</h4>
      {loading ? (
        <p>Cargando...</p>
      ) : progresos.filter((p) => p.estado === "iniciado").length === 0 ? (
        <p>Aún no has iniciado cursos</p>
      ) : (
        <Row className="mb-5">
          {progresos
            .filter((prog) => prog.estado === "iniciado")
            .map((prog) => (
              <Col md={4} key={prog.id_progreso} className="mb-3">
                <CursoCard curso={prog.tb_cursos!} estado={prog.estado} />
              </Col>
            ))}
        </Row>
      )}

      {/* Cursos recomendados */}
      <h4 className="mb-3">✨ Cursos que te pueden interesar</h4>
      <Row>
        {cursosRecomendados.length === 0 ? (
          <p>No hay cursos nuevos para recomendar</p>
        ) : (
          cursosRecomendados.map((curso) => (
            <Col md={4} key={curso.id_curso} className="mb-3">
              <CursoCard curso={curso} estado="no_iniciado" />
            </Col>
          ))
        )}
      </Row>
    </Container>
  );
}

export default Home;
