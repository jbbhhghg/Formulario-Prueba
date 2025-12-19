<?php
header('Content-Type: application/json');

require_once '../config/config.php';

$documento = isset($_POST['documento']) ? trim($_POST['documento']) : '';

if (empty($documento)) {
    echo json_encode(['existe' => false]);
    exit;
}

try {
    $sql = "SELECT id FROM usuarios WHERE documento = :documento";
    $stmt = $conexion->prepare($sql);
    $stmt->bindParam(':documento', $documento);
    $stmt->execute();
    
    $existe = $stmt->fetch() ? true : false;
    
    echo json_encode(['existe' => $existe]);
} catch(PDOException $e) {
    echo json_encode([
        'existe' => false,
        'error' => $e->getMessage()
    ]);
}
?>
