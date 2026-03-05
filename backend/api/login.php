<?php

require_once '../config/database.php';
require_once '../config/helpers.php';

setCabeceras();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respuestaJSON(['error' => 'Método no permitido'], 405);
}

$datos = obtenerBodyJSON();

if (empty($datos['email']) || empty($datos['password'])) {
    respuestaJSON(['error' => 'Email y contraseña son obligatorios'], 400);
}

$db = conectarBD();

// Buscar usuario por email
$stmt = $db->prepare("SELECT id, nombre, email, password_hash FROM usuarios WHERE email = ?");
$stmt->bind_param('s', $datos['email']);
$stmt->execute();
$usuario = $stmt->get_result()->fetch_assoc();
$stmt->close();

if (!$usuario || !password_verify($datos['password'], $usuario['password_hash'])) {
    respuestaJSON(['error' => 'Email o contraseña incorrectos'], 401);
}

// Generar nuevo token en cada login
$token = bin2hex(random_bytes(32));

$stmt = $db->prepare("UPDATE usuarios SET token = ? WHERE id = ?");
$stmt->bind_param('si', $token, $usuario['id']);
$stmt->execute();
$stmt->close();
$db->close();

respuestaJSON([
    'mensaje' => 'Sesión iniciada correctamente',
    'token'   => $token,
    'usuario' => [
        'id'     => $usuario['id'],
        'nombre' => $usuario['nombre'],
        'email'  => $usuario['email'],
    ],
]);
