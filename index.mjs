import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import cookieParser from 'cookie-parser'
import jwt from 'jsonwebtoken'
import { verificarToken } from './src/middlewares/auth.middleware.mjs'
import authRouter from './src/routes/auth.routes.mjs'
import { logger } from './src/middlewares/logger.middleware.mjs'
import competidoresRouter from './src/routes/competidores.routes.mjs'
import { obtenerEstadisticas } from './src/controllers/competidores.controller.mjs'

const app = express()
const PUERTO = process.env.PORT || 3000

app.use(express.json())
app.use(cookieParser())
app.use(express.static('public'))
app.use(logger)

app.use('/', authRouter)

app.use('/api/competidores', verificarToken, competidoresRouter)
app.get('/estadisticas', verificarToken, obtenerEstadisticas)

// Middleware que protege el acceso a las páginas HTML.
// Si el usuario no tiene token válido, lo redirige al login.
const protegerPagina = (req, res, next) => {
    const token = req.cookies?.token
    if (!token) {
        return res.redirect('/login.html')
    }
    try {
        jwt.verify(token, process.env.JWT_SECRET)
        next()
    } catch {
        return res.redirect('/login.html')
    }
}

// Rutas de páginas protegidas, solo accesibles con sesión activa
app.get('/items.html', protegerPagina, (req, res) => {
    res.sendFile('items.html', { root: 'public' })
})
app.get('/item.html', protegerPagina, (req, res) => {
    res.sendFile('item.html', { root: 'public' })
})
app.get('/procedimiento.html', protegerPagina, (req, res) => {
    res.sendFile('procedimiento.html', { root: 'public' })
})

// Iniciamos el servidor
app.listen(PUERTO, () => {
    console.log(`Servidor corriendo en http://localhost:${PUERTO}`)
})