import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Crear curso
export const crearCurso = async (req, res) => {
  const { titulo, descripcion, modulo, duracion } = req.body;

  try {
    // 🔎 Verificar si ya existe un curso con ese título
    const existe = await prisma.tb_cursos.findFirst({
      where: { titulo: titulo },
    });

    if (existe) {
      return res.status(400).json({ message: "El título ya está registrado" });
    }

    // ✅ Crear curso si no existe
    const nuevoCurso = await prisma.tb_cursos.create({
      data: {
        titulo: titulo,
        descripcion: descripcion,
        modulo: modulo,
        duracion: duracion,
      },
    });

    return res.status(201).json({
      message: "Curso creado correctamente",
      curso: nuevoCurso,
    });
  } catch (error) {
    console.error("❌ Error en crearCurso:", error);
    return res.status(500).json({ message: "Error con el servidor" });
  }
};

// Listar todos los cursos
export const listarCursos = async (req, res) => {
  try {
    const cursos = await prisma.tb_cursos.findMany();
    return res.json(cursos);
  } catch (error) {
    console.error("❌ Error en listarCursos:", error);
    return res.status(500).json({ message: "Error con el servidor" });
  }
};

// Obtener un curso por ID
export const obtenerCurso = async (req, res) => {
  const { id } = req.params;

  try {
    const curso = await prisma.tb_cursos.findUnique({
      where: { id_curso: parseInt(id) },
    });

    if (!curso) {
      return res.status(404).json({ message: "Curso no encontrado" });
    }

    return res.json(curso);
  } catch (error) {
    console.error("❌ Error en obtenerCurso:", error);
    return res.status(500).json({ message: "Error con el servidor" });
  }
};

// Listar cursos por módulo
export const listarCursosPorModulo = async (req, res) => {
  const { modulo } = req.params;

  try {
    const cursos = await prisma.tb_cursos.findMany({
      where: { modulo: modulo },
    });

    return res.json(cursos);
  } catch (error) {
    console.error("❌ Error en listarCursosPorModulo:", error);
    return res.status(500).json({ message: "Error con el servidor" });
  }
};
