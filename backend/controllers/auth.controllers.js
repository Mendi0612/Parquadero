// Importamos dependencias
import crypto from "crypto";
import { PrismaClient } from "@prisma/client";

// Inicializamos Prisma para acceder a la base de datos
const prisma = new PrismaClient();

/**
 * Verifica si la contraseña ingresada coincide con la contraseña encriptada
 * @param {string} password - Contraseña ingresada por el usuario
 * @param {string} storedHash - Contraseña almacenada en la BD (formato pbkdf2$...)
 * @returns {boolean} true si coincide, false si no
 **/


function verificarPassword(password, storedHash) {
  try {
    // Separar el hash en sus partes: algoritmo, iteraciones, sal y clave
    const [algo, iterations, salt, key] = storedHash.split("$");

    // Generar un hash con la contraseña ingresada usando los mismos parámetros
    const hashBuffer = crypto.pbkdf2Sync(
      password,                        // contraseña ingresada
      Buffer.from(salt, "hex"),        // sal original
      parseInt(iterations),            // número de iteraciones
      Buffer.from(key, "hex").length,  // longitud de la clave
      "sha256"                         // algoritmo de hash
    );

    // Comparar el hash generado con el almacenado en BD
    return hashBuffer.toString("hex") === key;
  } catch (err) {
    console.error("Error verificando contraseña:", err);
    return false;
  }
}

/**
 * Controlador para el login de usuario
 */
export const login = async (req, res) => {
  const { email, password } = req.body;
  console.log("Datos recibidos en login:", req.body);

  try {
    // 1. Buscar usuario por email
    const usuario = await prisma.tb_usuario.findUnique({
      where: { Email: email }, //asegurarse de usar el nombre correcto de la columna en Prisma
    });

    // 2. Si no existe → error 404
    if (!usuario) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    // 3. Verificar contraseña encriptada
    const passwordValida = verificarPassword(password, usuario.Password);

    if (!passwordValida) {
      return res.status(401).json({ message: "Contraseña incorrecta" });
    }

    // 4. Login exitoso → devolver datos del usuario
    console.log("Usuario logeado:", usuario);
    res.json({
      message: "Login exitoso",
      usuario: {
        Id_usuario: usuario.Id_usuario,
        Nombre: usuario.Nombre,
        Email: usuario.Email
      },
    });
  } catch (error) {
    // 5. Manejo de errores inesperados
    console.error("Error en login:", error);
    res.status(500).json({ message: "Error en el servidor" });
  }
};
