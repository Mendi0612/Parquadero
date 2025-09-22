import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button, Card, Container } from "react-bootstrap";
import { getCursoById } from "../servicios/cursosService";
import {
  crearProgreso,
  actualizarProgreso,
  getProgresosByUsuario,
} from "../servicios/progresoService";
import type { Curso } from "../modelos/Curso";
import type { Progreso } from "../modelos/progreso";

function CursoDetalle() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [curso, setCurso] = useState<Curso | null>(null);
  const [progreso, setProgreso] = useState<Progreso | null>(null);

  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");

  useEffect(() => {
    if (!id) return;

    // Traer curso
    getCursoById(Number(id)).then(setCurso);

    // Traer progreso del usuario en este curso
    getProgresosByUsuario(usuario.Id_usuario).then((progresos) => {
      const prog = progresos.find(
        (p) =>
          p.id_curso === Number(id) ||
          p.tb_cursos?.id_curso === Number(id) // 👈 por si viene anidado
      );
      setProgreso(prog || null);
    });
  }, [id, usuario.Id_usuario]);

  // Crear progreso si no existe
  const handleIniciar = async () => {
    if (!usuario.Id_usuario || !curso) return;

    try {
      const nuevoProgreso = await crearProgreso({
        id_usuario: usuario.Id_usuario,
        id_curso: curso.id_curso,
      });
      console.log("✅ Progreso creado:", nuevoProgreso);
      setProgreso(nuevoProgreso);
    } catch (err) {
      console.error("❌ Error al crear progreso:", err);
    }
  };

  // Actualizar progreso a completado
  const handleCompletar = async () => {
    if (!progreso) return;

    try {
      const actualizado = await actualizarProgreso(
        progreso.id_progreso,
        "completado"
      );
      console.log("✅ Progreso actualizado:", actualizado);
      setProgreso(actualizado);
    } catch (err) {
      console.error("❌ Error al actualizar progreso:", err);
    }
  };

  if (!curso) return <p className="text-center">Cargando curso...</p>;

  return (
    <Container className="mt-4">
      <Card className="shadow-sm">
        <Card.Body>
          <Card.Title>{curso.titulo}</Card.Title>
          <Card.Subtitle className="mb-2 text-muted">
            {curso.modulo}
          </Card.Subtitle>
          <Card.Text>{curso.descripcion}</Card.Text>
          <Card.Text>
            <strong>Duración:</strong> {curso.duracion} semanas
          </Card.Text>

          {/* Botones según progreso */}
          {!progreso && (
            <Button variant="primary" onClick={handleIniciar}>
              Iniciar curso
            </Button>
          )}

          {progreso?.estado === "iniciado" && (
            <Button variant="success" onClick={handleCompletar}>
              Marcar como completado
            </Button>
          )}

          {progreso?.estado === "completado" && (
            <p className="text-success">✅ Curso completado</p>
          )}

          <Button
            variant="secondary"
            className="ms-2"
            onClick={() => navigate("/home")}
          >
            Volver al inicio
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default CursoDetalle;
