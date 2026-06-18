// Importamos el cliente de PostgreSQL y dotenv para leer las variables de entorno
import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

// Creamos el pool de conexiones a la base de datos usando las variables del .env
const pool = new pg.Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
})

// Busca un usuario en la base de datos por su nombre de usuario
const buscarUsuario = async (username) => {
    const resultado = await pool.query(
        'SELECT * FROM usuarios WHERE username = $1',
        [username]
    )
    // Devuelve el primer resultado o null si no existe
    return resultado.rows[0] || null
}

export { buscarUsuario }