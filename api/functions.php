<?php
/**
 * Funciones de validación y utilidades
 */

/**
 * Validar tipo de documento
 */
function validarTipoDocumento($tipo) {
    if (empty($tipo)) {
        return 'El tipo de documento es obligatorio';
    }
    $tipos_validos = ['cedula', 'pasaporte', 'carnetExtrangeria'];
    if (!in_array($tipo, $tipos_validos)) {
        return 'Tipo de documento no válido';
    }
    return null;
}

/**
 * Validar documento
 */
function validarDocumento($documento) {
    if (empty($documento)) {
        return 'El documento es obligatorio';
    }
    if (strlen($documento) < 5 || strlen($documento) > 50) {
        return 'El documento debe tener entre 5 y 50 caracteres';
    }
    if (!preg_match('/^[a-zA-Z0-9\-]*$/', $documento)) {
        return 'El documento solo puede contener letras, números y guiones';
    }
    return null;
}

/**
 * Validar nombre
 */
function validarNombre($nombre) {
    if (empty($nombre)) {
        return 'El nombre es obligatorio';
    }
    if (strlen($nombre) < 3 || strlen($nombre) > 100) {
        return 'El nombre debe tener entre 3 y 100 caracteres';
    }
    if (!preg_match('/^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s]*$/', $nombre)) {
        return 'El nombre solo puede contener letras (incluyendo acentos), números y espacios';
    }
    return null;
}

/**
 * Validar edad
 */
function validarEdad($edad) {
    if ($edad < 18 || $edad > 120) {
        return 'Debes ser mayor de 18 años';
    }
    return null;
}

/**
 * Validar género
 */
function validarGenero($genero) {
    if (empty($genero)) {
        return 'El género es obligatorio';
    }
    $generos_validos = ['masculino', 'femenino', 'otro', 'prefiero_no_decir'];
    if (!in_array($genero, $generos_validos)) {
        return 'Género no válido';
    }
    return null;
}

/**
 * Validar intereses (JSON)
 */
function validarIntereses($intereses) {
    $intereses_array = json_decode($intereses, true);
    
    if (json_last_error() !== JSON_ERROR_NONE) {
        return 'Intereses: formato JSON inválido';
    }
    if (empty($intereses_array)) {
        return 'Debes seleccionar al menos un interés';
    }
    if (count($intereses_array) > 8) {
        return 'No puedes seleccionar más de 8 intereses';
    }
    return null;
}

/**
 * Validar coordenadas
 */
function validarCoordenadas($latitud, $longitud) {
    if ($latitud === null || $longitud === null || $latitud === 0 || $longitud === 0) {
        return 'Las coordenadas del dispositivo son obligatorias';
    }
    if ($latitud < -90 || $latitud > 90 || $longitud < -180 || $longitud > 180) {
        return 'Las coordenadas no son válidas';
    }
    return null;
}

/**
 * Validar todos los datos del formulario
 */
function validarFormulario($datos) {
    $errores = [];
    
    if ($error = validarTipoDocumento($datos['tipo_documento'])) $errores[] = $error;
    if ($error = validarDocumento($datos['documento'])) $errores[] = $error;
    if ($error = validarNombre($datos['nombre'])) $errores[] = $error;
    if ($error = validarEdad($datos['edad'])) $errores[] = $error;
    if ($error = validarGenero($datos['genero'])) $errores[] = $error;
    if ($error = validarIntereses($datos['intereses'])) $errores[] = $error;
    if ($error = validarCoordenadas($datos['latitud'], $datos['longitud'])) $errores[] = $error;
    
    return $errores;
}

/**
 * Guardar o actualizar registro en BD
 */
function guardarRegistro($conexion, $datos) {
    try {
        // Verificar si documento existe
        $sql = "SELECT id FROM usuarios WHERE documento = :documento";
        $stmt = $conexion->prepare($sql);
        $stmt->bindParam(':documento', $datos['documento']);
        $stmt->execute();
        $existe = $stmt->fetch();
        
        if ($existe) {
            // Actualizar
            $sql = "UPDATE usuarios SET 
                tipo_documento = :tipo_documento,
                nombre = :nombre,
                edad = :edad,
                genero = :genero,
                intereses = :intereses,
                latitud = :latitud,
                longitud = :longitud
                WHERE documento = :documento";
            $mensaje = 'Registro actualizado correctamente';
        } else {
            // Insertar
            $sql = "INSERT INTO usuarios 
                (tipo_documento, documento, nombre, edad, genero, intereses, latitud, longitud) 
                VALUES 
                (:tipo_documento, :documento, :nombre, :edad, :genero, :intereses, :latitud, :longitud)";
            $mensaje = 'Registro creado correctamente';
        }
        
        $stmt = $conexion->prepare($sql);
        $stmt->bindParam(':tipo_documento', $datos['tipo_documento']);
        $stmt->bindParam(':documento', $datos['documento']);
        $stmt->bindParam(':nombre', $datos['nombre']);
        $stmt->bindParam(':edad', $datos['edad']);
        $stmt->bindParam(':genero', $datos['genero']);
        $stmt->bindParam(':intereses', $datos['intereses']);
        $stmt->bindParam(':latitud', $datos['latitud']);
        $stmt->bindParam(':longitud', $datos['longitud']);
        
        if ($stmt->execute()) {
            return ['success' => true, 'mensaje' => $mensaje];
        } else {
            return ['success' => false, 'mensaje' => 'Error al guardar el registro'];
        }
    } catch(PDOException $e) {
        return ['success' => false, 'mensaje' => 'Error en la base de datos: ' . $e->getMessage()];
    }
}

/**
 * Obtener datos del POST
 */
function obtenerDatosPost() {
    return [
        'tipo_documento' => isset($_POST['tipo_documento']) ? trim($_POST['tipo_documento']) : '',
        'documento' => isset($_POST['documento']) ? trim($_POST['documento']) : '',
        'nombre' => isset($_POST['nombre']) ? trim($_POST['nombre']) : '',
        'edad' => isset($_POST['edad']) ? intval($_POST['edad']) : 0,
        'genero' => isset($_POST['genero']) ? trim($_POST['genero']) : '',
        'intereses' => isset($_POST['intereses']) ? $_POST['intereses'] : '[]',
        'latitud' => isset($_POST['latitud']) ? floatval($_POST['latitud']) : null,
        'longitud' => isset($_POST['longitud']) ? floatval($_POST['longitud']) : null,
    ];
}
?>
