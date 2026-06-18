// Importamos Router de Express para modularizar las rutas de autenticación
import { Router } from 'express'

// Importamos los controladores de login y logout
import { login, logout } from '../controllers/auth.controller.mjs'

const router = Router()

// POST /login — recibe las credenciales y genera la cookie con el token
router.post('/login', login)

// GET /cerrar-sesion — elimina la cookie y cierra la sesión activa
router.get('/cerrar-sesion', logout)

export default router