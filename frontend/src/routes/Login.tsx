import { useState } from "react";
import { Link } from "react-router-dom"; // 👈 Importamos Link

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("usuario", JSON.stringify(data.usuario));
        alert("✅ Login exitoso");
        window.location.href = "/home";
      } else {
        alert("❌ " + data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Error en el servidor");
    }
  };

  return (
    <div className="d-flex vh-100 bg-dark justify-content-center align-items-center">
      <div className="card p-4 shadow-lg" style={{ width: "400px" }}>
        <h2 className="text-center mb-4">Escuela de programasion 🧑🏻‍💻</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Correo</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ejemplo@correo.com"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              required
            />
          </div>

          <button type="submit" className="btn btn-danger w-100">
            Iniciar Sesión
          </button>
        </form>

        {/* 👇 Botón para ir a registro */}
        <div className="text-center mt-3">
          <p className="mb-1">¿No tienes cuenta?</p>
          <Link to="/registro" className="btn btn-outline-primary w-100">
            Registrarse
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
