<?php
header('Content-Type: application/json');

require_once '../config/config.php';

$documento = isset($_POST['documento']) ? trim($_POST['documento']) : '';

if (empty($documento)) {
    echo json_encode([
        'success' => false,
        'mensaje' => 'Documento requerido'
    ]);
    exit;
}

try {
    $sql = "DELETE FROM usuarios WHERE documento = :documento";
    $stmt = $conexion->prepare($sql);
    $stmt->bindParam(':documento', $documento);
    
    if ($stmt->execute()) {
        echo json_encode([
            'success' => true,
            'mensaje' => 'Registro eliminado correctamente'
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'mensaje' => 'Error al eliminar el registro'
        ]);
    }
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}
?>
