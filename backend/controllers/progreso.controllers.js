import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Crear progreso
export const crearProgreso = async (req, res) => {
  const { id_usuario, id_curso, fecha_inicio } = req.body;

  try {
    // Verificar si ya existe un progreso con ese usuario y curso
    const progresoExistente = await prisma.tb_progreso.findFirst({
      where: {
        id_usuario,
        id_curso,
      },
    });

    if (progresoExistente) {
      return res.status(400).json({
        message: "Ya existe un progreso para este usuario en este curso",
      });
    }

    // Crear progreso con estado "iniciado" siempre
    const nuevoProgreso = await prisma.tb_progreso.create({
      data: {
        id_usuario,
        id_curso,
        estado: "iniciado", // 👈 corregido
        fecha_inicio: fecha_inicio ? new Date(fecha_inicio) : new Date(),
      },
      include: {
        tb_cursos: true,  // 👈 incluir curso relacionado
        tb_usuario: true, // 👈 incluir usuario relacionado
      },
    });

    return res.status(201).json({
      message: "Progreso creado correctamente",
      progreso: nuevoProgreso,
    });
  } catch (error) {
    console.error("Error en crearProgreso:", error);
    return res.status(500).json({ message: "Error con el servidor" });
  }
};

// Listar todos los progresos
export const listarProgresos = async (req, res) => {
  try {
    const progresos = await prisma.tb_progreso.findMany({
      include: {
        tb_cursos: true,
        tb_usuario: true,
      },
    });
    return res.json(progresos);
  } catch (error) {
    console.error("Error en listarProgresos:", error);
    return res.status(500).json({ message: "Error con el servidor" });
  }
};

// Obtener progreso por usuario
export const obtenerProgresoUsuario = async (req, res) => {
  const { id_usuario } = req.params;

  try {
    const progresos = await prisma.tb_progreso.findMany({
      where: { id_usuario: parseInt(id_usuario) },
      include: {
        tb_cursos: true,  // incluir curso relacionado
        tb_usuario: true, // incluir usuario
      },
    });

    if (!progresos || progresos.length === 0) {
      return res.status(404).json({ message: "No hay progresos para este usuario" });
    }

    return res.json(progresos);
  } catch (error) {
    console.error("Error en obtenerProgresoUsuario:", error);
    return res.status(500).json({ message: "Error con el servidor" });
  }
};

// Actualizar progreso (por ejemplo, cambiar estado)
export const actualizarProgreso = async (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;

  try {
    // 1. Actualizar el progreso
    const progreso = await prisma.tb_progreso.update({
      where: { id_progreso: parseInt(id) },
      data: {
        estado,
        fecha_actualizado: new Date(),
      },
      include: {
        tb_cursos: true,  // 👈 incluir curso
        tb_usuario: true, // 👈 incluir usuario
      },
    });

    // 2. Si el estado es "completado", asignar la insignia al usuario
    if (estado === "completado") {
      // buscar la insignia del curso
      const insignia = await prisma.tb_insignias.findFirst({
        where: { id_curso: progreso.id_curso },
      });

      if (insignia) {
        // verificar si ya tiene la insignia
        const yaExiste = await prisma.tb_usuario_insignia.findFirst({
          where: {
            id_usuario: progreso.id_usuario,
            id_insignia: insignia.id_insignia,
          },
        });

        if (!yaExiste) {
          await prisma.tb_usuario_insignia.create({
            data: {
              id_usuario: progreso.id_usuario,
              id_insignia: insignia.id_insignia,
              fecha_obtenida: new Date(),
            },
          });
        }
      }
    }

    return res.json({
      message: "Progreso actualizado correctamente",
      progreso,
    });
  } catch (error) {
    console.error("Error en actualizarProgreso:", error);
    return res.status(500).json({ message: "Error con el servidor" });
  }
};
