import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Listar todas las insignias de un usuario
export const listarInsigniasUsuario = async (req, res) => {
  const { id_usuario } = req.params;

  try {
    const insignias = await prisma.tb_usuario_insignia.findMany({
      where: { id_usuario: parseInt(id_usuario) },
      include: { tb_insignia: true }, // Incluye detalles de la insignia
    });

    if (!insignias || insignias.length === 0) {
      return res.status(404).json({ message: "Este usuario no tiene insignias" });
    }

    return res.json(insignias);
  } catch (error) {
    console.error("Error en listarInsigniasUsuario:", error);
    return res.status(500).json({ message: "Error con el servidor" });
  }
};
