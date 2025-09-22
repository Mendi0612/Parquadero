import React, { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { crearUsuario } from "../servicios/usuarioService";

function Registro() {
  const [formData, setFormData] = useState({
    Nombre: "",
    Email: "",
    Password: "",
  });

  // Manejar cambios en los inputs
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Manejar el envío del formulario
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const nuevoUsuario = await crearUsuario(formData);
      console.log("Usuario registrado:", nuevoUsuario);
      alert("Usuario registrado con éxito ");
      window.location.href = "/login"; // redirigir a login
    } catch (error: any) {
      alert("Error registrando usuario");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-primary text-white text-center">
              <h3>Registro de Usuario</h3>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                {/* Nombre */}
                <div className="mb-3">
                  <label className="form-label">Nombre</label>
                  <input
                    type="text"
                    className="form-control"
                    name="Nombre"
                    value={formData.Nombre}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Correo Electrónico</label>
                  <input
                    type="email"
                    className="form-control"
                    name="Email"
                    value={formData.Email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label">Contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    name="Password"
                    value={formData.Password}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Botón */}
                <div className="d-grid">
                  <button type="submit" className="btn btn-success">
                    Registrarse
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Link para login */}
          <p className="text-center mt-3">
            ¿Ya tienes una cuenta? <a href="/login">Inicia sesión aquí</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Registro;
