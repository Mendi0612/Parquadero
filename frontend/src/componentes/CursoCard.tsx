import { Card, Button } from "react-bootstrap";

interface Curso {
  id_curso: number;
  titulo: string;
  descripcion: string;
  modulo: string;
  duracion: number;
}

interface CursoCardProps {
  curso: Curso;
}

function CursoCard({ curso }: CursoCardProps) {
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
        <Button variant="primary">Ver más</Button>
      </Card.Body>
    </Card>
  );
}

export default CursoCard;
