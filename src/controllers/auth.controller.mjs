// Importamos bcrypt para verificar la contraseña encriptada
import bcrypt from 'bcrypt'

// Importamos jsonwebtoken para generar el token de acceso
import jwt from 'jsonwebtoken'

// Importamos el modelo para buscar el usuario en la base de datos
import { buscarUsuario } from '../models/usuario.model.mjs'

// Controlador de login: verifica las credenciales y genera una cookie con el token
const login = async (req, res) => {
    const { username, password } = req.body

    try {
        // Buscamos el usuario en la base de datos por su nombre de usuario
        const usuario = await buscarUsuario(username)

        // Si no existe el usuario, respondemos con error 401 (No autorizado)
        if (!usuario) {
            return res.status(401).json({ status: 'error', mensaje: 'Credenciales inválidas' })
        }

        // Verificamos la contraseña contra el hash almacenado en la base de datos
        const passwordValida = await bcrypt.compare(password, usuario.password_hash)

        if (!passwordValida) {
            return res.status(401).json({ status: 'error', mensaje: 'Credenciales inválidas' })
        }

        // Generamos el token JWT con el id y username del usuario
        const token = jwt.sign(
            { id: usuario.id, username: usuario.username },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        // Enviamos el token en una cookie httpOnly para mayor seguridad
        res.cookie('token', token, { httpOnly: true })
        res.status(200).json({ status: 'success', mensaje: 'Login exitoso' })

    } catch (error) {
        // Si ocurre un error inesperado, respondemos con error 500 (Error interno)
        res.status(500).json({ status: 'error', mensaje: 'Error interno del servidor' })
    }
}

// Controlador de logout: elimina la cookie del cliente y redirige al login
const logout = (req, res) => {
    res.clearCookie('token')
    res.redirect('/login.html')
}

export { login, logout }