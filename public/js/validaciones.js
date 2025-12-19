// Variables globales
let coordenadas = { latitud: null, longitud: null };
let formularioEditando = false;
let documentoEditando = null;

document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.getElementById('formulario');
    const btnCoordenadas = document.getElementById('btnCoordenadas');
    const generoSearch = document.getElementById('generoSearch');
    const interesesSearch = document.getElementById('interesesSearch');
    
    // Capturar coordenadas al cargar
    capturarCoordenadas();
    
    // Event listeners
    formulario.addEventListener('submit', manejarEnvioFormulario);
    btnCoordenadas.addEventListener('click', capturarCoordenadas);
    generoSearch.addEventListener('input', filtrarGenero);
    interesesSearch.addEventListener('input', filtrarIntereses);
    
    // Validaciones en tiempo real
    document.getElementById('documento').addEventListener('blur', validarDocumento);
    document.getElementById('nombre').addEventListener('input', validarNombre);
    document.getElementById('edad').addEventListener('change', validarEdad);
    
    // Cargar registros
    cargarRegistros();
});

/**
 * Validar documento - evitar duplicados
 */
function validarDocumento() {
    const documento = document.getElementById('documento').value.trim();
    const mensajeDiv = document.getElementById('docMensaje');
    const inputDoc = document.getElementById('documento');
    
    if (documento.length === 0) {
        inputDoc.classList.remove('error', 'success');
        mensajeDiv.textContent = '';
        return;
    }
    
    // Si estamos editando, permitir el mismo documento
    if (formularioEditando && documento === documentoEditando) {
        inputDoc.classList.add('success');
        mensajeDiv.textContent = '✓ Documento válido (actual)';
        mensajeDiv.className = 'mensaje exito';
        return;
    }
    
    // Verificar si el documento ya existe
    fetch('../api/verificar_documento.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: 'documento=' + encodeURIComponent(documento)
    })
    .then(response => response.json())
    .then(data => {
        if (data.existe) {
            inputDoc.classList.add('error');
            inputDoc.classList.remove('success');
            mensajeDiv.textContent = '✗ Este documento ya está registrado';
            mensajeDiv.className = 'mensaje error';
        } else {
            inputDoc.classList.add('success');
            inputDoc.classList.remove('error');
            mensajeDiv.textContent = '✓ Documento disponible';
            mensajeDiv.className = 'mensaje exito';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        mensajeDiv.textContent = 'Error al verificar documento';
        mensajeDiv.className = 'mensaje error';
    });
}

/**
 * Validar nombre - solo letras y números
 */
function validarNombre() {
    const nombre = document.getElementById('nombre').value;
    const mensajeDiv = document.getElementById('nombreMensaje');
    const inputNombre = document.getElementById('nombre');
    
    // Expresión regular: solo letras (incluyendo acentos), números y espacios
    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s]*$/;
    
    if (nombre.length === 0) {
        inputNombre.classList.remove('error', 'success');
        mensajeDiv.textContent = '';
        return;
    }
    
    if (!regex.test(nombre)) {
        inputNombre.classList.add('error');
        inputNombre.classList.remove('success');
        mensajeDiv.textContent = '✗ Solo se permiten letras, números y espacios';
        return;
    }
    
    if (nombre.length < 3) {
        inputNombre.classList.add('error');
        inputNombre.classList.remove('success');
        mensajeDiv.textContent = '✗ El nombre debe tener mínimo 3 caracteres';
        return;
    }
    
    inputNombre.classList.add('success');
    inputNombre.classList.remove('error');
    mensajeDiv.textContent = '✓ Nombre válido';
}

/**
 * Validar edad - mayor de edad
 */
function validarEdad() {
    const edad = parseInt(document.getElementById('edad').value);
    const mensajeDiv = document.getElementById('edadMensaje');
    const inputEdad = document.getElementById('edad');
    
    if (isNaN(edad) || edad === 0) {
        inputEdad.classList.remove('error', 'success');
        mensajeDiv.textContent = '';
        return;
    }
    
    if (edad < 18) {
        inputEdad.classList.add('error');
        inputEdad.classList.remove('success');
        mensajeDiv.textContent = '✗ Debes ser mayor de 18 años';
        return;
    }
    
    if (edad > 120) {
        inputEdad.classList.add('error');
        inputEdad.classList.remove('success');
        mensajeDiv.textContent = '✗ La edad no es válida';
        return;
    }
    
    inputEdad.classList.add('success');
    inputEdad.classList.remove('error');
    mensajeDiv.textContent = '✓ Mayor de edad';
}

/**
 * Capturar coordenadas del dispositivo
 */
function capturarCoordenadas() {
    const btnCoordenadas = document.getElementById('btnCoordenadas');
    const coordMensaje = document.getElementById('coordMensaje');
    
    if ('geolocation' in navigator) {
        btnCoordenadas.textContent = 'Capturando...';
        btnCoordenadas.disabled = true;
        
        navigator.geolocation.getCurrentPosition(
            function(position) {
                coordenadas.latitud = position.coords.latitude;
                coordenadas.longitud = position.coords.longitude;
                
                document.getElementById('latitud').value = coordenadas.latitud;
                document.getElementById('longitud').value = coordenadas.longitud;
                
                coordMensaje.textContent = `✓ Ubicación: ${coordenadas.latitud.toFixed(4)}, ${coordenadas.longitud.toFixed(4)}`;
                coordMensaje.style.color = '#27ae60';
                
                btnCoordenadas.textContent = 'Coordenadas Capturadas ✓';
                btnCoordenadas.disabled = false;
            },
            function(error) {
                let mensaje = '';
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        mensaje = '✗ Permiso denegado. Habilita la ubicación en tu navegador.';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        mensaje = '✗ Información de ubicación no disponible.';
                        break;
                    case error.TIMEOUT:
                        mensaje = '✗ Tiempo de espera agotado.';
                        break;
                    default:
                        mensaje = '✗ Error al obtener ubicación.';
                }
                
                coordMensaje.textContent = mensaje;
                coordMensaje.style.color = '#e74c3c';
                btnCoordenadas.textContent = 'Intentar de nuevo';
                btnCoordenadas.disabled = false;
            }
        );
    } else {
        coordMensaje.textContent = '✗ Geolocalización no soportada en este navegador';
        coordMensaje.style.color = '#e74c3c';
    }
}

/**
 * Filtrar género con búsqueda
 */
function filtrarGenero() {
    const searchValue = document.getElementById('generoSearch').value.toLowerCase();
    const select = document.getElementById('genero');
    
    Array.from(select.options).forEach(option => {
        if (option.value === '') return;
        
        const texto = option.textContent.toLowerCase();
        if (texto.includes(searchValue)) {
            option.style.display = '';
        } else {
            option.style.display = 'none';
        }
    });
}

/**
 * Filtrar intereses con búsqueda
 */
function filtrarIntereses() {
    const searchValue = document.getElementById('interesesSearch').value.toLowerCase();
    const labels = document.querySelectorAll('#interesesList label');
    
    labels.forEach(label => {
        const texto = label.textContent.toLowerCase();
        if (texto.includes(searchValue)) {
            label.style.display = '';
        } else {
            label.style.display = 'none';
        }
    });
}

/**
 * Obtener intereses seleccionados como JSON
 */
function obtenerIntereses() {
    const checkboxes = document.querySelectorAll('input[name="intereses"]:checked');
    const intereses = [];
    
    checkboxes.forEach(checkbox => {
        intereses.push(checkbox.value);
    });
    
    return JSON.stringify(intereses);
}

/**
 * Validar todo el formulario
 */
function validarFormulario() {
    const documento = document.getElementById('documento');
    const nombre = document.getElementById('nombre');
    const edad = document.getElementById('edad');
    const genero = document.getElementById('genero');
    const tipoDocumento = document.getElementById('tipoDocumento');
    const intereses = document.querySelectorAll('input[name="intereses"]:checked');
    
    let valido = true;
    
    // Validar documento
    if (documento.value.trim() === '') {
        documento.classList.add('error');
        valido = false;
    }
    
    // Validar nombre
    if (nombre.value.trim() === '') {
        nombre.classList.add('error');
        valido = false;
    }
    
    // Validar edad
    const edadNum = parseInt(edad.value);
    if (isNaN(edadNum) || edadNum < 18 || edadNum > 120) {
        edad.classList.add('error');
        valido = false;
    }
    
    // Validar género
    if (genero.value === '') {
        genero.classList.add('error');
        valido = false;
    }
    
    // Validar tipo documento
    if (tipoDocumento.value === '') {
        tipoDocumento.classList.add('error');
        valido = false;
    }
    
    // Validar intereses (mínimo 1)
    if (intereses.length === 0) {
        document.getElementById('interesesList').style.borderColor = '#e74c3c';
        valido = false;
    } else {
        document.getElementById('interesesList').style.borderColor = '';
    }
    
    // Validar coordenadas
    if (!coordenadas.latitud || !coordenadas.longitud) {
        document.getElementById('btnCoordenadas').style.borderColor = '#e74c3c';
        valido = false;
    }
    
    return valido;
}

/**
 * Manejar envío del formulario con AJAX
 */
function manejarEnvioFormulario(e) {
    e.preventDefault();
    
    const respuestaDiv = document.getElementById('respuesta');
    
    // Validar formulario
    if (!validarFormulario()) {
        respuestaDiv.textContent = '✗ Por favor, completa todos los campos correctamente';
        respuestaDiv.className = 'respuesta error';
        return;
    }
    
    // Recolectar datos
    const datos = new FormData(document.getElementById('formulario'));
    datos.append('intereses', obtenerIntereses());
    
    // Enviar por AJAX
    fetch('../api/procesar_formulario.php', {
        method: 'POST',
        body: datos
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            respuestaDiv.textContent = '✓ ' + data.mensaje;
            respuestaDiv.className = 'respuesta success';
            
            // Limpiar formulario
            document.getElementById('formulario').reset();
            document.getElementById('generoSearch').value = '';
            document.getElementById('interesesSearch').value = '';
            
            // Limpiar clases de validación
            document.querySelectorAll('input, select').forEach(input => {
                input.classList.remove('error', 'success');
            });
            
            // Resetear modo edición
            formularioEditando = false;
            documentoEditando = null;
            
            // Recargar registros
            cargarRegistros();
            
            // Limpiar mensaje después de 3 segundos
            setTimeout(() => {
                respuestaDiv.textContent = '';
                respuestaDiv.className = 'respuesta';
            }, 3000);
        } else {
            respuestaDiv.textContent = '✗ Error: ' + data.mensaje;
            respuestaDiv.className = 'respuesta error';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        respuestaDiv.textContent = '✗ Error al enviar el formulario';
        respuestaDiv.className = 'respuesta error';
    });
}

/**
 * Cargar y mostrar registros
 */
function cargarRegistros() {
    fetch('../api/obtener_registros.php')
    .then(response => response.json())
    .then(data => {
        const bodyTabla = document.getElementById('bodyTabla');
        const registrosContainer = document.getElementById('registrosContainer');
        
        bodyTabla.innerHTML = '';
        
        if (data.success && data.registros.length > 0) {
            registrosContainer.style.display = 'block';
            
            data.registros.forEach(registro => {
                const fila = document.createElement('tr');
                
                // Parsear intereses JSON
                let intereses = '';
                try {
                    const interesesArray = JSON.parse(registro.intereses);
                    intereses = interesesArray.join(', ');
                } catch(e) {
                    intereses = registro.intereses;
                }
                
                fila.innerHTML = `
                    <td>${registro.documento}</td>
                    <td>${registro.nombre}</td>
                    <td>${registro.edad}</td>
                    <td>${registro.genero}</td>
                    <td>${intereses}</td>
                    <td>
                        <button class="btn-accion btn-editar" onclick="editarRegistro('${registro.documento}')">Editar</button>
                        <button class="btn-accion btn-eliminar" onclick="eliminarRegistro('${registro.documento}')">Eliminar</button>
                    </td>
                `;
                
                bodyTabla.appendChild(fila);
            });
        } else {
            registrosContainer.style.display = 'none';
        }
    })
    .catch(error => {
        console.error('Error al cargar registros:', error);
    });
}

/**
 * Editar registro
 */
function editarRegistro(documento) {
    fetch('../api/obtener_registro.php?documento=' + encodeURIComponent(documento))
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            const registro = data.registro;
            
            // Llenar formulario
            document.getElementById('tipoDocumento').value = registro.tipo_documento;
            document.getElementById('documento').value = registro.documento;
            document.getElementById('nombre').value = registro.nombre;
            document.getElementById('edad').value = registro.edad;
            document.getElementById('genero').value = registro.genero;
            document.getElementById('latitud').value = registro.latitud;
            document.getElementById('longitud').value = registro.longitud;
            
            // Limpiar intereses seleccionados
            document.querySelectorAll('input[name="intereses"]').forEach(cb => {
                cb.checked = false;
            });
            
            // Marcar intereses del registro
            try {
                const intereses = JSON.parse(registro.intereses);
                intereses.forEach(interes => {
                    const checkbox = document.querySelector(`input[name="intereses"][value="${interes}"]`);
                    if (checkbox) checkbox.checked = true;
                });
            } catch(e) {
                console.error('Error parseando intereses:', e);
            }
            
            // Actualizar coordenadas mostradas
            document.getElementById('coordMensaje').textContent = `✓ Ubicación: ${parseFloat(registro.latitud).toFixed(4)}, ${parseFloat(registro.longitud).toFixed(4)}`;
            
            // Modo edición
            formularioEditando = true;
            documentoEditando = documento;
            
            // Scroll al formulario
            document.querySelector('.formulario-wrapper').scrollIntoView({ behavior: 'smooth' });
            
            document.querySelector('.btn-primario').textContent = 'Actualizar Registro';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error al cargar el registro');
    });
}

/**
 * Eliminar registro
 */
function eliminarRegistro(documento) {
    if (confirm('¿Estás seguro de que deseas eliminar este registro?')) {
        fetch('../api/eliminar_registro.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: 'documento=' + encodeURIComponent(documento)
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('✓ Registro eliminado correctamente');
                cargarRegistros();
            } else {
                alert('✗ Error: ' + data.mensaje);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error al eliminar el registro');
        });
    }
}
