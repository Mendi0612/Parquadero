import { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import CursoCard from "../componentes/CursoCard";
import { getCursos } from "../servicios/cursosService";

interface Curso {
  id_curso: number;
  titulo: string;
  descripcion: string;
  modulo: string;
  duracion: number;
}

function Cursos() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCursos()
      .then((data) => setCursos(data))
      .catch((err) => console.error("❌ Error cargando cursos:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Container className="mt-4">
      <h1 className="text-center mb-4">📚 Cursos Disponibles</h1>

      {loading ? (
        <p className="text-center">Cargando cursos...</p>
      ) : (
        <Row>
          {cursos.map((curso) => (
            <Col md={4} key={curso.id_curso} className="mb-4">
              <CursoCard curso={curso} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default Cursos;
