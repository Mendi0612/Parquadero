import { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import CursoCard from "../componentes/CursoCard";
import { getCursos } from "../servicios/cursosService";
import { getProgresosByUsuario } from "../servicios/progresoService";
import type { Curso } from "../modelos/Curso";
import type { Progreso } from "../modelos/progreso";

function Cursos() {
  const [cursosPorModulo, setCursosPorModulo] = useState<
    Record<string, Curso[]>
  >({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("usuario") || "{}");

    if (!userData?.Id_usuario) {
      console.warn("⚠ No hay usuario logueado");
      setLoading(false);
      return;
    }

    Promise.all([getCursos(), getProgresosByUsuario(userData.Id_usuario)])
      .then(([todosCursos, progresosUsuario]) => {
        // IDs de cursos ya iniciados o completados
        const cursosUsuarioIds = progresosUsuario.map(
          (p: Progreso) => p.tb_cursos.id_curso
        );

        // Filtrar los que no han sido iniciados
        const cursosNoIniciados = todosCursos.filter(
          (curso: Curso) => !cursosUsuarioIds.includes(curso.id_curso)
        );

        // Agrupar por módulo
        const agrupados: Record<string, Curso[]> = {};
        cursosNoIniciados.forEach((curso) => {
          if (!agrupados[curso.modulo]) {
            agrupados[curso.modulo] = [];
          }
          agrupados[curso.modulo].push(curso);
        });

        setCursosPorModulo(agrupados);
      })
      .catch((err) => console.error("❌ Error cargando cursos:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Container className="mt-4">
      <h1 className="text-center mb-4">📚 Cursos que aún no has iniciado</h1>

      {loading ? (
        <p className="text-center">Cargando cursos...</p>
      ) : Object.keys(cursosPorModulo).length === 0 ? (
        <p className="text-center">
          🎉 Ya has iniciado todos los cursos disponibles
        </p>
      ) : (
        Object.keys(cursosPorModulo).map((modulo) => (
          <div key={modulo} className="mb-5">
            <h3 className="mb-3">📂 Módulo: {modulo}</h3>
            <Row>
              {cursosPorModulo[modulo].map((curso) => (
                <Col md={4} key={curso.id_curso} className="mb-4">
                  <CursoCard curso={curso} estado="no_iniciado" />
                </Col>
              ))}
            </Row>
          </div>
        ))
      )}
    </Container>
  );
}

export default Cursos;
