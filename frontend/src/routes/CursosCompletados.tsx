import { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import CursoCard from "../componentes/CursoCard";
import { getProgresosByUsuario } from "../servicios/progresoService";
import type { Progreso } from "../modelos/progreso";

function CursosCompletados() {
  const [cursosCompletados, setCursosCompletados] = useState<Progreso[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("usuario") || "{}");

    if (userData.Id_usuario) {
      getProgresosByUsuario(userData.Id_usuario)
        .then((data) => {
          // Filtrar solo los completados
          const completados = data.filter(
            (prog: Progreso) => prog.estado === "completado"
          );
          setCursosCompletados(completados);
        })
        .catch((err) => {
          console.error("❌ Error cargando cursos completados:", err);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">📚 Cursos Completados</h2>

      {loading ? (
        <p className="text-center">Cargando cursos completados...</p>
      ) : cursosCompletados.length === 0 ? (
        <p className="text-center text-muted">
          Todavía no has completado ningún curso.
        </p>
      ) : (
        <Row>
          {cursosCompletados.map((prog) => (
            <Col md={4} key={prog.id_progreso} className="mb-3">
              <CursoCard curso={prog.tb_cursos!} estado="completado" />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default CursosCompletados;
