import { useEffect, useState } from "react";

interface Insignia {
  id_usuario_insignia: number;
  id_insignia: number;
  id_usuario: number;
  fecha_obtenida: string;
  tb_insignia: {
    nombre: string;
    descripcion: string;
  };
}

function Insignias() {
  const [insignias, setInsignias] = useState<Insignia[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulamos usuario guardado en localStorage
    const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");

    if (!usuario.Id_usuario) {
      alert("Debes iniciar sesión primero");
      return;
    }

    fetch(`http://localhost:3000/api/usuario-insignia/${usuario.Id_usuario}`)
      .then((res) => res.json())
      .then((data) => {
        setInsignias(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error cargando insignias:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center mt-4">Cargando insignias...</p>;

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">🏅 Mis Insignias</h2>
      <div className="row">
        {insignias.length === 0 ? (
          <p className="text-center">Aún no tienes insignias 😢</p>
        ) : (
          insignias.map((insignia) => (
            <div key={insignia.id_usuario_insignia} className="col-md-4 mb-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{insignia.tb_insignia.nombre}</h5>
                  <p className="card-text">{insignia.tb_insignia.descripcion}</p>
                  <small className="text-muted">
                    Obtenida:{" "}
                    {new Date(insignia.fecha_obtenida).toLocaleDateString()}
                  </small>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Insignias;
