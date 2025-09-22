import React, { useEffect, useState } from "react";
import type { FC } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

interface Curso {
  id_curso: number;
  titulo: string;
  descripcion: string;
  modulo: string;
  duracion: string;
}

const CursosCompletados: FC = () => {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCursos = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/progreso/completados/1"); 
        // 👆 Aquí 1 sería el id_usuario (puedes pasarlo dinámico si tienes login)
        const data = await res.json();
        setCursos(data);
      } catch (error) {
        console.error("Error cargando cursos completados:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCursos();
  }, []);

  if (loading) {
    return <div className="text-center mt-5">Cargando cursos completados...</div>;
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">📚 Cursos Completados</h2>
      {cursos.length === 0 ? (
        <p className="text-center text-muted">Todavía no has completado ningún curso.</p>
      ) : (
        <div className="row">
          {cursos.map((curso) => (
            <div key={curso.id_curso} className="col-md-4 mb-3">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">{curso.titulo}</h5>
                  <p className="card-text">{curso.descripcion}</p>
                  <span className="badge bg-success">Completado ✅</span>
                </div>
                <div className="card-footer text-muted">
                  Módulo: {curso.modulo} · Duración: {curso.duracion}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CursosCompletados;
