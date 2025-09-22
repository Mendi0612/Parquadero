import axios from "axios";
import type { usuario_insignia } from "../modelos/usuario_insignia";

const API_URL = "http://localhost:3000/api/usuario-insignias";

/**
 * Listar insignias de un usuario
 */
export const getInsigniasDeUsuario = async (id_usuario: number): Promise<usuario_insignia[]> => {
  const res = await axios.get(`${API_URL}/${id_usuario}`);
  return res.data;
};
