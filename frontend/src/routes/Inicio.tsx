import React from "react";


function Inicio() {
  return (
    <div>
      {/* Banner superior */}
      <header className="bg-dark text-white py-4">
        <div className="container d-flex align-items-center justify-content-between">
          {/* Logo Izquierdo */}
          <div className="d-flex align-items-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2721/2721297.png"
              alt="Logo Escuela"
              width="60"
              className="me-3"
            />
            <h2 className="mb-0">Escuela de Programación  🧑🏻‍💻</h2>
          </div>

          {/* Logo Derecho */}
          <div>
            <img
              src="https://cdn-icons-png.flaticon.com/512/919/919828.png"
              alt="Logo Extra"
              width="60"
            />
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="container my-5 text-center">
        <h1 className="fw-bold">Bienvenido a la Escuela de Programación</h1>
        <p className="lead">
          Democratizando el conocimiento a través de la práctica y el aprendizaje constante.
        </p>

        {/* Botones de navegación */}
        <div className="d-flex justify-content-center gap-3 mt-4">
          <a href="/login" className="btn btn-primary btn-lg">
            Iniciar Sesión
          </a>
          <a href="/registros" className="btn btn-success btn-lg">
            Registrarse
          </a>
        </div>
      </main>
    </div>
  );
}

export default Inicio;
