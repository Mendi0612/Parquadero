export interface Insignia {
  id_insignia: number;
  imagen: string;
  id_curso: number;
  tb_cursos?: {
    id_curso: number;
    titulo: string;
    descripcion: string;
    modulo: string;
    duracion: string;
  };
}
