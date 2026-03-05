<?php

require_once '../config/database.php';
require_once '../config/helpers.php';

setCabeceras();

$metodo = $_SERVER['REQUEST_METHOD'];
$db = conectarBD();
$usuarioId = verificarToken($db);

// ── GET /api/planes.php ───────────────────────────────────
// Con paginación: ?pagina=1&limite=6
if ($metodo === 'GET') {
    $pagina = max(1, (int) ($_GET['pagina'] ?? 1));
    $limite = max(1, min(20, (int) ($_GET['limite'] ?? 6)));
    $offset = ($pagina - 1) * $limite;

    // Total de planes del usuario (para calcular páginas)
    $stmtTotal = $db->prepare("SELECT COUNT(*) AS total FROM planes WHERE usuario_id = ?");
    $stmtTotal->bind_param('i', $usuarioId);
    $stmtTotal->execute();
    $total = $stmtTotal->get_result()->fetch_assoc()['total'];
    $stmtTotal->close();

    $totalPaginas = (int) ceil($total / $limite);

    // Planes de la página actual
    $stmt = $db->prepare(
        "SELECT * FROM planes WHERE usuario_id = ? ORDER BY creado_en DESC LIMIT ? OFFSET ?"
    );
    $stmt->bind_param('iii', $usuarioId, $limite, $offset);
    $stmt->execute();
    $resultado = $stmt->get_result();
    $stmt->close();

    $planes = [];
    while ($plan = $resultado->fetch_assoc()) {
        $stmtAct = $db->prepare("SELECT * FROM actividades WHERE plan_id = ?");
        $stmtAct->bind_param('i', $plan['id']);
        $stmtAct->execute();
        $actividades = $stmtAct->get_result();

        $plan['actividades'] = [];
        while ($actividad = $actividades->fetch_assoc()) {
            $actividad['tips'] = json_decode($actividad['tips']) ?? [];
            $plan['actividades'][] = $actividad;
        }
        $stmtAct->close();
        $planes[] = $plan;
    }

    $db->close();
    respuestaJSON([
        'planes'       => $planes,
        'total'        => (int) $total,
        'pagina'       => $pagina,
        'totalPaginas' => $totalPaginas,
    ]);
}

// ── POST /api/planes.php ──────────────────────────────────
if ($metodo === 'POST') {
    $datos = obtenerBodyJSON();

    $camposRequeridos = ['vibe', 'entorno', 'presupuesto', 'personas', 'titulo', 'actividades'];
    foreach ($camposRequeridos as $campo) {
        if (empty($datos[$campo])) {
            respuestaJSON(['error' => "El campo '$campo' es obligatorio"], 400);
        }
    }

    if (count($datos['actividades']) < 2) {
        respuestaJSON(['error' => 'Se necesitan al menos 2 actividades'], 400);
    }

    $stmt = $db->prepare(
        "INSERT INTO planes (usuario_id, vibe, entorno, presupuesto, personas, titulo) VALUES (?, ?, ?, ?, ?, ?)"
    );
    $stmt->bind_param('isssss', $usuarioId, $datos['vibe'], $datos['entorno'],
        $datos['presupuesto'], $datos['personas'], $datos['titulo']);

    if (!$stmt->execute()) {
        respuestaJSON(['error' => 'Error al crear el plan'], 500);
    }

    $planId = $db->insert_id;
    $stmt->close();

    foreach ($datos['actividades'] as $actividad) {
        $tipsJSON = json_encode($actividad['tips'] ?? [], JSON_UNESCAPED_UNICODE);
        $stmt = $db->prepare(
            "INSERT INTO actividades (plan_id, dia, titulo, emoji, descripcion, duracion, coste, tips)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
        );
        $stmt->bind_param('isssssss', $planId, $actividad['dia'], $actividad['titulo'],
            $actividad['emoji'], $actividad['descripcion'], $actividad['duracion'],
            $actividad['coste'], $tipsJSON);

        if (!$stmt->execute()) {
            respuestaJSON(['error' => 'Error al guardar las actividades'], 500);
        }
        $stmt->close();
    }

    $db->close();
    respuestaJSON(['mensaje' => 'Plan creado correctamente', 'id' => $planId], 201);
}

respuestaJSON(['error' => 'Método no permitido'], 405);
