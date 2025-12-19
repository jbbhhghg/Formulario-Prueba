<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');

// Incluir configuración y funciones
require_once '../config/config.php';
require_once 'functions.php';

// Verificar método POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'mensaje' => 'Método de solicitud no válido']);
    exit;
}

// Obtener datos
$datos = obtenerDatosPost();

// Validar datos
$errores = validarFormulario($datos);

// Si hay errores
if (!empty($errores)) {
    echo json_encode([
        'success' => false,
        'mensaje' => 'Validación fallida: ' . implode(', ', $errores),
        'errores' => $errores
    ]);
    exit;
}

// Guardar en BD
$resultado = guardarRegistro($conexion, $datos);
echo json_encode($resultado);
?>
