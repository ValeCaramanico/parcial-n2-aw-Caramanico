// Importamos jsonwebtoken para verificar el token de acceso
import jwt from 'jsonwebtoken'

// Middleware de autenticación: verifica que el cliente tenga una cookie con un token válido.
// Si no tiene token o es inválido, bloquea el acceso y responde con error 401.
const verificarToken = (req, res, next) => {
    const token = req.cookies?.token

    // Si no hay cookie con token, el cliente no está autenticado
    if (!token) {
        return res.status(401).json({ status: 'error', mensaje: 'Acceso no autorizado. Iniciá sesión.' })
    }

    try {
        // Verificamos que el token sea válido y no haya expirado
        const payload = jwt.verify(token, process.env.JWT_SECRET)
        req.usuario = payload
        next()
    } catch (error) {
        return res.status(401).json({ status: 'error', mensaje: 'Token inválido o expirado.' })
    }
}

export { verificarToken }