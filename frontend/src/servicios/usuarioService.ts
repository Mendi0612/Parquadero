// servicios/usuarioService.ts
import axios from "axios";
import type { Usuario } from "../modelos/usuario";

const API_URL = "http://localhost:3000/api";

export const crearUsuario = async (usuario: Omit<Usuario, "Id_usuario">) => {
  try {
    const res = await axios.post(`${API_URL}/crearUsuario`, usuario);
    return res.data; // el backend debería devolver el usuario creado
  } catch (error) {
    console.error(" Error creando usuario:", error);
    throw error;
  }
};
