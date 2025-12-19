<?php
header('Content-Type: application/json');

try {
    // Incluir configuración
    require_once 'config.php';
    
    // Crear tabla de usuarios
    $sql = "CREATE TABLE IF NOT EXISTS usuarios (
        id INT PRIMARY KEY AUTO_INCREMENT,
        documento VARCHAR(50) UNIQUE NOT NULL,
        tipo_documento VARCHAR(50) NOT NULL,
        nombre VARCHAR(100) NOT NULL,
        edad INT NOT NULL,
        genero VARCHAR(50) NOT NULL,
        intereses JSON NOT NULL,
        latitud DECIMAL(10, 8),
        longitud DECIMAL(11, 8),
        fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_documento (documento)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;";
    
    $conexion->exec($sql);
    
    echo json_encode([
        'success' => true,
        'mensaje' => 'Base de datos y tabla creadas correctamente',
        'tabla' => 'usuarios'
    ]);
    
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}
?>
