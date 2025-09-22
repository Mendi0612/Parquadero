import { Router } from "express";
import {crearInsignia,listarInsignias,asignarInsigniaAUsuario,listarInsigniasDeUsuario} from "../controllers/insignias.controllers.js";
import { uploadInsignia } from "../insignias/uploadInsignias.js";

const router = Router();

// Crear insignia con imagen
router.post("/insignias", uploadInsignia.single("imagen"), crearInsignia);

// Listar todas las insignias
router.get("/insignias", listarInsignias);

// Asignar insignia a usuario
router.post("/insignias/asignar", asignarInsigniaAUsuario);

// Listar insignias de un usuario
router.get("/insignias/usuario/:id_usuario", listarInsigniasDeUsuario);

export default router;
