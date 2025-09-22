import type { Curso } from "./Curso";

export interface Progreso {
  id_progreso: number;
  id_usuario: number;
  id_curso: number;
  estado: "iniciado" | "no_iniciado" | "completado";
  fecha_inicio: string;
  fecha_actualizado?: string;
  tb_cursos: Curso; // si incluyes curso en el backend
}
