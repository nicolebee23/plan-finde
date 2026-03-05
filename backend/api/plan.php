<?php

require_once '../config/database.php';
require_once '../config/helpers.php';

setCabeceras();

$metodo = $_SERVER['REQUEST_METHOD'];
$id = isset($_GET['id']) ? (int) $_GET['id'] : 0;

if ($id <= 0) {
    respuestaJSON(['error' => 'ID no válido'], 400);
}

$db = conectarBD();
$usuarioId = verificarToken($db);

// Comprobación de propiedad reutilizable
function comprobarPropietario($db, $planId, $usuarioId) {
    $stmt = $db->prepare("SELECT id FROM planes WHERE id = ? AND usuario_id = ?");
    $stmt->bind_param('ii', $planId, $usuarioId);
    $stmt->execute();
    $plan = $stmt->get_result()->fetch_assoc();
    $stmt->close();

    if (!$plan) {
        respuestaJSON(['error' => 'Plan no encontrado'], 404);
    }
}

// ── GET /api/plan.php?id=1 ────────────────────────────────
if ($metodo === 'GET') {
    comprobarPropietario($db, $id, $usuarioId);

    $stmt = $db->prepare("SELECT * FROM planes WHERE id = ?");
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $plan = $stmt->get_result()->fetch_assoc();
    $stmt->close();

    $stmt = $db->prepare("SELECT * FROM actividades WHERE plan_id = ?");
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $actividades = $stmt->get_result();

    $plan['actividades'] = [];
    while ($actividad = $actividades->fetch_assoc()) {
        $actividad['tips'] = json_decode($actividad['tips']) ?? [];
        $plan['actividades'][] = $actividad;
    }

    $stmt->close();
    $db->close();
    respuestaJSON($plan);
}

// ── PUT /api/plan.php?id=1 ────────────────────────────────
if ($metodo === 'PUT') {
    $datos = obtenerBodyJSON();

    $camposRequeridos = ['vibe', 'entorno', 'presupuesto', 'personas', 'titulo', 'actividades'];
    foreach ($camposRequeridos as $campo) {
        if (empty($datos[$campo])) {
            respuestaJSON(['error' => "El campo '$campo' es obligatorio"], 400);
        }
    }

    comprobarPropietario($db, $id, $usuarioId);

    $stmt = $db->prepare(
        "UPDATE planes SET vibe = ?, entorno = ?, presupuesto = ?, personas = ?, titulo = ?
         WHERE id = ?"
    );
    $stmt->bind_param('sssssi', $datos['vibe'], $datos['entorno'], $datos['presupuesto'],
        $datos['personas'], $datos['titulo'], $id);

    if (!$stmt->execute()) {
        respuestaJSON(['error' => 'Error al actualizar el plan'], 500);
    }
    $stmt->close();

    $stmt = $db->prepare("DELETE FROM actividades WHERE plan_id = ?");
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $stmt->close();

    foreach ($datos['actividades'] as $actividad) {
        $tipsJSON = json_encode($actividad['tips'] ?? [], JSON_UNESCAPED_UNICODE);
        $stmt = $db->prepare(
            "INSERT INTO actividades (plan_id, dia, titulo, emoji, descripcion, duracion, coste, tips)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
        );
        $stmt->bind_param('isssssss', $id, $actividad['dia'], $actividad['titulo'],
            $actividad['emoji'], $actividad['descripcion'], $actividad['duracion'],
            $actividad['coste'], $tipsJSON);

        if (!$stmt->execute()) {
            respuestaJSON(['error' => 'Error al actualizar las actividades'], 500);
        }
        $stmt->close();
    }

    $db->close();
    respuestaJSON(['mensaje' => 'Plan actualizado correctamente']);
}

// ── DELETE /api/plan.php?id=1 ─────────────────────────────
if ($metodo === 'DELETE') {
    comprobarPropietario($db, $id, $usuarioId);

    $stmt = $db->prepare("DELETE FROM planes WHERE id = ?");
    $stmt->bind_param('i', $id);

    if (!$stmt->execute()) {
        respuestaJSON(['error' => 'Error al eliminar el plan'], 500);
    }

    $stmt->close();
    $db->close();
    respuestaJSON(['mensaje' => 'Plan eliminado correctamente']);
}

respuestaJSON(['error' => 'Método no permitido'], 405);
