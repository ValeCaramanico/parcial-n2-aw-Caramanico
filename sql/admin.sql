-- Crear la tabla de usuarios
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    username VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    session_id VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar el usuario admin con contraseña: admin123
INSERT INTO usuarios (username, password_hash) VALUES
('admin', '$2b$10$NV.yRQIZ3UKuTfewd9GYp.fZHI2vJiIweoyWT4TjjRKMQtj1HSC3W');