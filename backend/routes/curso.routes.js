import { Router } from "express";
import {crearCurso,listarCursos,obtenerCurso,listarCursosPorModulo,} from "../controllers/curso.controllers.js";

const router = Router();

// Crear curso
router.post("/cursos", crearCurso);

// Listar todos los cursos
router.get("/cursos", listarCursos);

// Ver un curso por ID
router.get("/cursos/:id", obtenerCurso);

// Listar cursos por módulo
router.get("/cursos/modulo/:modulo", listarCursosPorModulo);

export default router;