import { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import CursoCard from "../componentes/CursoCard";
import { getProgresosByUsuario } from "../servicios/progresoService";

interface Curso {
  id_curso: number;
  titulo: string;
  descripcion: string;
  modulo: string;
  duracion: string;
}

interface Progreso {
  id_progreso: number;
  estado: string;
  tb_cursos: Curso;
}

function Home() {
  const [usuario, setUsuario] = useState<any>(null);
  const [progresos, setProgresos] = useState<Progreso[]>([]);
  const [loading, setLoading] = useState(true);

  // Cursos recomendados (de momento estáticos)
  const cursosRecomendados: Curso[] = [
    {
      id_curso: 1,
      titulo: "JavaScript desde cero",
      descripcion: "Aprende JS paso a paso con ejemplos prácticos",
      modulo: "Frontend",
      duracion: "10h",
    },
    {
      id_curso: 2,
      titulo: "Bases de datos con SQL",
      descripcion: "Domina consultas SQL y diseño de BD",
      modulo: "Backend",
      duracion: "12h",
    },
    {
      id_curso: 3,
      titulo: "React avanzado",
      descripcion: "Hooks, Context y buenas prácticas",
      modulo: "Frontend",
      duracion: "8h",
    },
  ];

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("usuario") || "{}");
    setUsuario(userData);

    if (userData.Id_usuario) {
      getProgresosByUsuario(userData.Id_usuario)
        .then((data) => {
          setProgresos(data);
        })
        .catch((err) => {
          console.error("Error cargando progresos:", err);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <Container className="mt-4">
      {/* Saludo */}
      <h2 className="mb-4">👋 Hola {usuario?.Nombre || "Estudiante"}</h2>

      {/* Cursos recomendados */}
      <h4 className="mb-3">✨ Cursos que te pueden interesar</h4>
      <Row className="mb-5">
        {cursosRecomendados.map((curso) => (
          <Col md={4} key={curso.id_curso} className="mb-3">
            <CursoCard curso={curso} />
          </Col>
        ))}
      </Row>

      {/* Tus cursos en progreso */}
      <h4 className="mb-3">📚 Tus cursos en progreso</h4>
      {loading ? (
        <p>Cargando...</p>
      ) : progresos.length === 0 ? (
        <p>Aún no has iniciado cursos</p>
      ) : (
        <Row>
          {progresos.map((prog) => (
            <Col md={4} key={prog.id_progreso} className="mb-3">
              <CursoCard curso={prog.tb_cursos} />
              <span className="badge bg-warning text-dark mt-2">
                Estado: {prog.estado}
              </span>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default Home;
