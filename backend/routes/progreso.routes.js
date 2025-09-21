import { Router } from "express";
import { crearProgreso, listarProgresos, obtenerProgresoUsuario, actualizarProgreso } from "../controllers/progreso.controllers.js";

const router = Router();

router.post("/progresos", crearProgreso); // Crear progreso
router.get("/progresos", listarProgresos); // Listar todos
router.get("/progresos/usuario/:id_usuario", obtenerProgresoUsuario); // Progresos por usuario
router.put("/progresos/:id", actualizarProgreso); // Actualizar progreso (estado)

export default router;
