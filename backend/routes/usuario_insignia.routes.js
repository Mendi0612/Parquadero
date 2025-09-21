import { Router } from "express";
import { listarInsigniasUsuario } from "../controllers/usuario_insignia.controllers.js";

const router = Router();

// Listar todas las insignias de un usuario
router.get("/usuario-insignias/:id_usuario", listarInsigniasUsuario);

export default router;
