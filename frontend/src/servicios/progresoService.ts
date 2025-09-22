import axios from "axios";

const API_URL = "http://localhost:3000/api/progreso";

export const getProgresosByUsuario = async (id_usuario: number) => {
  const res = await axios.get(`${API_URL}/progresos/usuario/${id_usuario}`);
  return res.data;
};
