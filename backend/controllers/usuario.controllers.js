import { PrismaClient } from "@prisma/client";
import crypto from "crypto";

const prisma = new PrismaClient();

// función para encriptar la contraseña antes de guardarla
function encriptarPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const iterations = 1000;
  const keylen = 64;

  const hash = crypto
    .pbkdf2Sync(password, Buffer.from(salt, "hex"), iterations, keylen, "sha256")
    .toString("hex");

  return `pbkdf2$${iterations}$${salt}$${hash}`;
}

// Controlador
export const CrearUser = async (req, res) => {
  const { Nombre, Email, Password } = req.body;

  try {
    // Verificar si ya existe un usuario con ese correo
    const existe = await prisma.tb_usuario.findUnique({
      where: { Email },
    });

    if (existe) {
      return res.status(400).json({ message: "El correo ya está registrado" });
    }

    // Encriptar contraseña
    const passwordHash = encriptarPassword(Password);

    // Crear usuario en la DB
    const nuevoUsuario = await prisma.tb_usuario.create({
      data: {
        Nombre,
        Email,
        Password: passwordHash,
      },
    });

    return res.status(201).json({
      message: "Usuario creado correctamente",
      usuario: nuevoUsuario,
    });
  } catch (error) {
    console.error("Error en CrearUser:", error);
    return res.status(500).json({ message: "Error en el servidor" });
  }
};
