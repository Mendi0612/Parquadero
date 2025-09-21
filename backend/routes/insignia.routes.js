import { Router } from "express";
import {crearInsignia,listarInsignias,asignarInsigniaAUsuario,listarInsigniasDeUsuario} from "../controllers/insignias.controllers.js";

const router = Router();

// Crear insignia
router.post("/insignias", crearInsignia);

// Listar todas
router.get("/insignias", listarInsignias);

// Asignar insignia a usuario
router.post("/insignias/asignar", asignarInsigniaAUsuario);

// Listar insignias de un usuario
router.get("/insignias/usuario/:id_usuario", listarInsigniasDeUsuario);

export default router;
