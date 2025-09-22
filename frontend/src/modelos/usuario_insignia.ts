export interface usuario_insignia {
  id_usuario_insignia: number;
  id_usuario: number;
  id_insignia: number;
  fecha_obtenida: string;

  // Relación con la insignia
  tb_insignia?: {
    id_insignia: number;
    imagen: string;
    id_curso: number;
  };
}