<?php
header('Content-Type: application/json');

require_once '../config/config.php';

$documento = isset($_GET['documento']) ? trim($_GET['documento']) : '';

if (empty($documento)) {
    echo json_encode([
        'success' => false,
        'mensaje' => 'Documento requerido'
    ]);
    exit;
}

try {
    $sql = "SELECT id, documento, tipo_documento, nombre, edad, genero, intereses, latitud, longitud 
            FROM usuarios 
            WHERE documento = :documento";
    $stmt = $conexion->prepare($sql);
    $stmt->bindParam(':documento', $documento);
    $stmt->execute();
    
    $registro = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($registro) {
        echo json_encode([
            'success' => true,
            'registro' => $registro
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'mensaje' => 'Registro no encontrado'
        ]);
    }
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}
?>
