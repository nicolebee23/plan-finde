<?php

define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'plan_finde');

function conectarBD() {
    $conexion = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    $conexion->set_charset('utf8mb4');

    if ($conexion->connect_error) {
        http_response_code(500);
        echo json_encode([
            'error' => 'Error de conexión con la base de datos: ' . $conexion->connect_error
        ]);
        exit();
    }

    return $conexion;
}
