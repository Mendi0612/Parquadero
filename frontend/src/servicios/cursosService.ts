// servicios/cursosService.ts
import axios from "axios";
import type { Curso } from "../modelos/Curso";

const API_URL = "http://localhost:3000/api/cursos";

/**
 * Obtener todos los cursos
 */
export const getCursos = async (): Promise<Curso[]> => {
  const res = await axios.get(API_URL);
  return res.data;
};

/**
 * Crear curso
 */
export const crearCurso = async (curso: Omit<Curso, "id_curso">): Promise<Curso> => {
  const res = await axios.post(API_URL, curso);
  return res.data;
};

/**
 * Obtener un curso por ID
 */
export const getCursoById = async (id: number): Promise<Curso> => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

/**
 * Obtener cursos por módulo
 */
export const getCursosByModulo = async (modulo: string): Promise<Curso[]> => {
  const res = await axios.get(`${API_URL}/modulo/${modulo}`);
  return res.data;
};
