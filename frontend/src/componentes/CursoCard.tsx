import { Card, Button, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import type { Curso } from "../modelos/Curso";

interface CursoCardProps {
  curso: Curso;
  estado?: "iniciado" | "no_iniciado" | "completado";
}

function CursoCard({ curso, estado }: CursoCardProps) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Body>
        <Card.Title>{curso.titulo}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          {curso.modulo}
        </Card.Subtitle>
        <Card.Text>{curso.descripcion}</Card.Text>
        <Card.Text>
          <strong>Duración:</strong> {curso.duracion} semanas
        </Card.Text>

        {/* Lógica según estado */}
        {estado === "iniciado" && (
          <Link to={`/cursos/${curso.id_curso}`}>
            <Button variant="success">Continuar curso</Button>
          </Link>
        )}
    
        {estado === "no_iniciado" && (
          <Link to={`/cursos/${curso.id_curso}`}>
            <Button variant="primary">Ver detalle</Button>
          </Link>
        )}

        {estado === "completado" && <Badge bg="info">🏆 Completado</Badge>}
      </Card.Body>
    </Card>
  );
}

export default CursoCard;