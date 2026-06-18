// Middleware de logging: registra cada solicitud entrante con fecha, método y ruta.
const logger = (req, res, next) => {
    const fecha = new Date().toLocaleString('es-AR')
    console.log(`[${fecha}] ${req.method} ${req.url}`)
    next()
}

// Middleware de validación: verifica que el parámetro ID sea un número válido.
// Si no lo es, corta el flujo y responde con error 400 (Bad Request) antes
// de llegar al controlador, evitando procesamiento innecesario.
const validarId = (req, res, next) => {
    const id = Number(req.params.id)
    if (isNaN(id) || id <= 0) {
        return res.status(400).json({
            status: 'error',
            mensaje: 'El ID debe ser un número válido mayor a cero'
        })
    }
    next()
}

export { logger, validarId }