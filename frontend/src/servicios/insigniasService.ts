import axios from "axios";

const API_URL = "http://localhost:3000/api/insignias";

/**
 * Crear una nueva insignia
 */
export const crearInsignia = async (imagen: string, id_curso: number) => {
  const res = await axios.post(API_URL, { imagen, id_curso });
  return res.data;
};

/**
 * Listar todas las insignias
 */
export const getInsignias = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

/**
 * Asignar una insignia a un usuario
 */
export const asignarInsigniaAUsuario = async (id_usuario: number, id_insignia: number) => {
  const res = await axios.post(`${API_URL}/asignar`, { id_usuario, id_insignia });
  return res.data;
};

/**
 * Listar todas las insignias de un usuario
 */
export const getInsigniasDeUsuario = async (id_usuario: number) => {
  const res = await axios.get(`${API_URL}/usuario/${id_usuario}`);
  return res.data;
};