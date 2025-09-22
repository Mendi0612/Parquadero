import axios from "axios";
import type { Progreso } from "../modelos/progreso";

const API_URL = "http://localhost:3000/api/progresos";

/**
 * Crear un nuevo progreso
 */
export const crearProgreso = async (progreso: {
  id_usuario: number;
  id_curso: number;
  fecha_inicio?: string;
}): Promise<Progreso> => {
  const res = await axios.post(API_URL, progreso);
  return res.data.progreso; // 👈 el backend devuelve { message, progreso }
};

/**
 * Listar todos los progresos
 */
export const getProgresos = async (): Promise<Progreso[]> => {
  const res = await axios.get(API_URL);
  return res.data;
};

/**
 * Obtener progresos de un usuario
 */
export const getProgresosByUsuario = async (
  id_usuario: number
): Promise<Progreso[]> => {
  const res = await axios.get(`${API_URL}/usuario/${id_usuario}`);
  return res.data;
};

/**
 * Actualizar estado de un progreso
 */
export const actualizarProgreso = async (
  id_progreso: number,
  estado: "iniciado" | "no_iniciado" | "completado"
): Promise<Progreso> => {
  const res = await axios.put(`${API_URL}/${id_progreso}`, { estado });
  return res.data.progreso; // 👈 el backend devuelve { message, progreso }
};
