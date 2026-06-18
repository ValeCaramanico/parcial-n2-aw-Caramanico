import competidores from '../../competidores.json' with { type: 'json' }

//devuelve todos los competidores
const obtenerTodos = (req, res) => {
    res.status(200).json({
        status: 'success',
        cantidad: competidores.length,
        data: competidores
    })
}

//devuelve un competidor por su ID
const obtenerPorId = (req, res) => {

    const id = Number(req.params.id)
    const competidor = competidores.find(c => c.id === id)

    // Si no existe ningún competidor con ese ID, responde con error 404
    if (!competidor) {
        return res.status(404).json({
            status: 'error',
            mensaje: `No se encontró ningún competidor con el ID ${id}`
        })
    }

    res.status(200).json({
        status: 'success',
        data: competidor
    })
}

//calcula estadísticas de la competencia
const obtenerEstadisticas = (req, res) => {
    // Lider: el competidor con mayor puntaje
    const lider = competidores.reduce((a, b) => a.puntaje > b.puntaje ? a : b)

    // Promedio: suma de todos los puntajes dividido la cantidad de competidores (10)
    const promedio = competidores.reduce((suma, c) => suma + c.puntaje, 0) / competidores.length

    // Podio: los 3 primeros ordenados por puntaje de mayor a menor
    const podio = [...competidores]
        .sort((a, b) => b.puntaje - a.puntaje)
        .slice(0, 3)

    res.status(200).json({
        status: 'success',
        data: {
            lider,
            puntaje_promedio: promedio.toFixed(2),
            podio
        }
    })
}

export { obtenerTodos, obtenerPorId, obtenerEstadisticas }