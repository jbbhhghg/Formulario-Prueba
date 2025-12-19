<?php
header('Content-Type: application/json');

require_once '../config/config.php';

try {
    $sql = "SELECT id, documento, tipo_documento, nombre, edad, genero, intereses, latitud, longitud 
            FROM usuarios 
            ORDER BY fecha_creacion DESC";
    $stmt = $conexion->prepare($sql);
    $stmt->execute();
    
    $registros = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode([
        'success' => true,
        'registros' => $registros
    ]);
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}
?>
