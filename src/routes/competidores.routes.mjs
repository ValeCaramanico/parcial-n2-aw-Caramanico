import { Router } from 'express'
import { obtenerTodos, obtenerPorId } from '../controllers/competidores.controller.mjs'
import { validarId } from '../middlewares/logger.middleware.mjs'
const router = Router()

// GET /api/competidores — devuelve todos los competidores
router.get('/', obtenerTodos)

// GET /api/competidores/:id — valida el ID antes de buscar el competidor
router.get('/:id', validarId, obtenerPorId)

export default router