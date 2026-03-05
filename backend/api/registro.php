<?php

require_once '../config/database.php';
require_once '../config/helpers.php';

setCabeceras();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respuestaJSON(['error' => 'Método no permitido'], 405);
}

$datos = obtenerBodyJSON();

// Validar campos
if (empty($datos['nombre']) || empty($datos['email']) || empty($datos['password'])) {
    respuestaJSON(['error' => 'Nombre, email y contraseña son obligatorios'], 400);
}

if (!filter_var($datos['email'], FILTER_VALIDATE_EMAIL)) {
    respuestaJSON(['error' => 'El email no tiene un formato válido'], 400);
}

if (strlen($datos['password']) < 4) {
    respuestaJSON(['error' => 'La contraseña debe tener al menos 4 caracteres'], 400);
}

$db = conectarBD();

// Comprobar si el email ya existe
$stmt = $db->prepare("SELECT id FROM usuarios WHERE email = ?");
$stmt->bind_param('s', $datos['email']);
$stmt->execute();
$existe = $stmt->get_result()->fetch_assoc();
$stmt->close();

if ($existe) {
    respuestaJSON(['error' => 'Ya existe una cuenta con ese email'], 409);
}

// Crear usuario
$passwordHash = password_hash($datos['password'], PASSWORD_BCRYPT);
$token = bin2hex(random_bytes(32));

$stmt = $db->prepare(
    "INSERT INTO usuarios (nombre, email, password_hash, token) VALUES (?, ?, ?, ?)"
);
$stmt->bind_param('ssss', $datos['nombre'], $datos['email'], $passwordHash, $token);

if (!$stmt->execute()) {
    respuestaJSON(['error' => 'Error al crear la cuenta'], 500);
}

$usuarioId = $db->insert_id;
$stmt->close();
$db->close();

respuestaJSON([
    'mensaje' => 'Cuenta creada correctamente',
    'token'   => $token,
    'usuario' => [
        'id'     => $usuarioId,
        'nombre' => $datos['nombre'],
        'email'  => $datos['email'],
    ],
], 201);
