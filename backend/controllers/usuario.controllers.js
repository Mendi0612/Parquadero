import crypto from "crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Función para encriptar contraseñas
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const iterations = 100000;
  const hash = crypto.pbkdf2Sync(password, Buffer.from(salt, "hex"), iterations, 64, "sha256");

  return `pbkdf2$${iterations}$${salt}$${hash.toString("hex")}`;
}

export const CrearUser = async (req, res) => {
  const { nombre, email, password } = req.body;

  try {
    // Revisar si ya existe el usuario
    const existe = await prisma.tb_usuario.findUnique({
      where: { Email: email },
    });

    if (existe) {
      return res.status(400).json({ message: "Correo ya registrado" });
    }

    // Encriptar contraseña
    const contraseñaSegura = hashPassword(password);

    // 3️⃣ Crear usuario (Prisma inserta fecha automáticamente por @default(now()))
    const nuevoUsuario = await prisma.tb_usuario.create({
      data: {
        Nombre: nombre,
        Email: email,
        Password: contraseñaSegura,
      },
    });

    // 4️⃣ Respuesta
    return res.status(201).json({
      message: "Usuario registrado correctamente",
      usuario: nuevoUsuario,
    });
  } catch (error) {
    console.error("❌ Error en CrearUser:", error);
    return res.status(500).json({
      message: "Error con el servidor",
      error: error.message,
    });
  }
};
