# Formulario de Registro con MySQL

Formulario completo con validaciones, AJAX y base de datos MySQL.

## 📁 Estructura

```
Formulario Prueba/
├── public/
│   ├── index.html
│   ├── css/estilos.css
│   └── js/validaciones.js
├── api/
│   ├── procesar_formulario.php
│   ├── functions.php
│   ├── verificar_documento.php
│   ├── obtener_registros.php
│   ├── obtener_registro.php
│   └── eliminar_registro.php
├── config/
│   ├── config.php
│   └── setup.php
└── README.md
```

## ⚡ Instalación Rápida

### 1. Copiar archivos
Coloca la carpeta `Formulario Prueba` en:
```
C:\xampp\htdocs\
```

### 2. Crear base de datos
Abre en el navegador:
```
http://localhost/Formulario%20Prueba/config/setup.php
```

Deberías ver:
```json
{"success": true, "mensaje": "Base de datos y tabla creadas correctamente"}
```

### 3. Usar el formulario
```
http://localhost/Formulario%20Prueba/public/index.html
```

## 📋 Campos del Formulario

- **Tipo de Documento**: Cédula, Pasaporte, Carnet Extranjería
- **Documento**: 5-50 caracteres (evita duplicados)
- **Nombre**: 3-100 caracteres (letras, acentos, números)
- **Edad**: 18-120 años
- **Género**: Seleccionar con búsqueda
- **Intereses**: Múltiples opciones (deportes, música, lectura, viajes, tecnología, gastronomía, arte, fotografía)
- **Coordenadas GPS**: Captura automática

## ✅ Funcionalidades

- Validación cliente (JavaScript)
- Validación servidor (PHP)
- Prevención de documentos duplicados
- CRUD completo (crear, leer, editar, eliminar)
- Tabla de registros
- Diseño responsivo
- Almacenamiento en MySQL

## 🔒 Seguridad

- PDO con prepared statements (previene SQL injection)
- Validación en servidor
- Sanitización de datos
- Índice único en documento

## 📊 Base de Datos

La tabla `usuarios` se crea automáticamente con:
- id (autoincremento)
- documento (único)
- tipo_documento
- nombre
- edad
- genero
- intereses (JSON)
- latitud, longitud
- fecha_creacion, fecha_actualizacion

## ⚙️ Configuración

Para cambiar usuario/contraseña MySQL, edita `config/config.php`:

```php
define('DB_USER', 'root');      // Usuario MySQL
define('DB_PASS', '');          // Contraseña MySQL
define('DB_HOST', 'localhost'); // Host
define('DB_PORT', 3306);        // Puerto
```

## 🚀 Deploy en Servidor

1. Copia la carpeta al servidor web
2. Modifica `config/config.php` con credenciales del servidor
3. Abre `config/setup.php` en el navegador
4. Accede a `public/index.html`

**En producción:**
- Usa HTTPS
- Cambia contraseña de MySQL
- Guarda `config.php` fuera del root web

## 🐛 Problemas Comunes

**"No se puede conectar a MySQL"**
- Verifica que XAMPP está iniciado
- Revisa que MySQL está corriendo

**"Tabla no encontrada"**
- Abre `config/setup.php` en el navegador

**"Las rutas AJAX no funcionan"**
- Asegúrate de acceder desde: `http://localhost/Formulario%20Prueba/public/index.html`
- Los archivos PHP deben estar en `api/`

**"No se capturan coordenadas"**
- Permite permisos de ubicación en el navegador
- En producción necesitas HTTPS

## 📦 Dependencias

**Ninguna**. Usa:
- Vanilla JavaScript (sin jQuery, React, etc.)
- PHP puro (sin Laravel, Symfony, etc.)
- MySQL nativo

## 💡 Próximas Mejoras

- Autenticación de usuarios
- Exportar a CSV/PDF
- Búsqueda avanzada
- Paginación
- Historial de cambios
