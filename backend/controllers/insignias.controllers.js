import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Crear una nueva insignia ligada a un curso
export const crearInsignia = async (req, res) => {
  try {
    const { id_curso } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Debes subir una imagen (campo 'imagen')" });
    }

    // Guardar ruta relativa de la imagen
    const imagenPath = `/insignias/${req.file.filename}`;

    const nuevaInsignia = await prisma.tb_insignias.create({
      data: {
        imagen: imagenPath,
        id_curso: parseInt(id_curso, 10),
      },
    });

    return res.status(201).json({
      message: "Insignia creada correctamente",
      insignia: {
        ...nuevaInsignia,
        imagen: `${req.protocol}://${req.get("host")}${imagenPath}`, // URL completa
      },
    });
  } catch (error) {
    console.error("Error en crearInsignia:", error);
    return res.status(500).json({ message: "Error con el servidor" });
  }
};

// Listar todas las insignias
export const listarInsignias = async (req, res) => {
  try {
    const insignias = await prisma.tb_insignias.findMany({
      include: {
        tb_cursos: true, // mostrar info del curso al que pertenece
      },
    });

    return res.json(insignias);
  } catch (error) {
    console.error("Error en listarInsignias:", error);
    return res.status(500).json({ message: "Error con el servidor" });
  }
};

// Asignar una insignia a un usuario
export const asignarInsigniaAUsuario = async (req, res) => {
  const { id_usuario, id_insignia } = req.body;

  try {
    // Verificar si ya tiene esa insignia
    const yaExiste = await prisma.tb_usuario_insignia.findFirst({
      where: { id_usuario: parseInt(id_usuario), id_insignia: parseInt(id_insignia) },
    });

    if (yaExiste) {
      return res.status(400).json({ message: "El usuario ya tiene esta insignia" });
    }

    const nuevaRelacion = await prisma.tb_usuario_insignia.create({
      data: {
        id_usuario: parseInt(id_usuario),
        id_insignia: parseInt(id_insignia),
        fecha_obtenida: new Date(),
      },
    });

    return res.status(201).json({
      message: "Insignia asignada al usuario",
      usuarioInsignia: nuevaRelacion,
    });
  } catch (error) {
    console.error("Error en asignarInsigniaAUsuario:", error);
    return res.status(500).json({ message: "Error con el servidor" });
  }
};

// Listar todas las insignias de un usuario
export const listarInsigniasDeUsuario = async (req, res) => {
  const { id_usuario } = req.params;

  try {
    const insigniasUsuario = await prisma.tb_usuario_insignia.findMany({
      where: { id_usuario: parseInt(id_usuario) },
      include: {
        tb_insignias: true, // datos de la insignia
      },
    });

    return res.json(insigniasUsuario);
  } catch (error) {
    console.error("Error en listarInsigniasDeUsuario:", error);
    return res.status(500).json({ message: "Error con el servidor" });
  }
};
