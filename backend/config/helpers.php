<?php

function setCabeceras() {
    header('Content-Type: application/json; charset=utf-8');
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');

    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(204);
        exit();
    }
}

function respuestaJSON($datos, $codigo = 200) {
    http_response_code($codigo);
    echo json_encode($datos, JSON_UNESCAPED_UNICODE);
    exit();
}

function obtenerBodyJSON() {
    $body = file_get_contents('php://input');
    $datos = json_decode($body, true);

    if (json_last_error() !== JSON_ERROR_NONE) {
        respuestaJSON(['error' => 'JSON no válido en el cuerpo de la petición'], 400);
    }

    return $datos;
}

function verificarToken($db) {
    $token = null;

    // Método 1: getallheaders()
    $cabeceras = getallheaders();
    foreach ($cabeceras as $nombre => $valor) {
        if (strtolower($nombre) === 'authorization') {
            $token = $valor;
            break;
        }
    }

    // Método 2: variable de servidor (fallback para XAMPP Windows)
    if (!$token && isset($_SERVER['HTTP_AUTHORIZATION'])) {
        $token = $_SERVER['HTTP_AUTHORIZATION'];
    }

    // Método 3: Apache mod_rewrite workaround
    if (!$token && isset($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) {
        $token = $_SERVER['REDIRECT_HTTP_AUTHORIZATION'];
    }

    // el valor puede venir vacío, ser "Bearer null" o similar;
    // nos aseguramos de no pasarle eso a la consulta.
    if (!$token || !str_starts_with($token, 'Bearer ')) {
        respuestaJSON(['error' => 'Token no proporcionado. Inicia sesión.'], 401);
    }

    $token = substr($token, 7);
    $token = trim($token);
    if ($token === '' || $token === 'null') {
        respuestaJSON(['error' => 'Token no válido. Inicia sesión.'], 401);
    }

    $stmt = $db->prepare("SELECT id FROM usuarios WHERE token = ?");
    $stmt->bind_param('s', $token);
    $stmt->execute();
    $usuario = $stmt->get_result()->fetch_assoc();
    $stmt->close();

    if (!$usuario) {
        respuestaJSON(['error' => 'Token no válido o sesión expirada.'], 401);
    }

    return $usuario['id'];
}
