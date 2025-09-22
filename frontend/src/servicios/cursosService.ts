import axios from "axios";

const API_URL = "http://localhost:3000/api/cursos";

export const getCursos = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const getCursoById = async (id: number) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

export const getCursosByModulo = async (modulo: string) => {
  const res = await axios.get(`${API_URL}/modulo/${modulo}`);
  return res.data;
};
