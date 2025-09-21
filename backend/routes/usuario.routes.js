import { Router } from "express";
import { CrearUser } from "../controllers/usuario.controllers.js";

const router=Router();

router.post("/crearUsuario",CrearUser);


export default router;