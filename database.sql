-- ============================================================
-- Plan Finde - Script de base de datos
-- Motor: MySQL
-- ============================================================

CREATE DATABASE IF NOT EXISTS plan_finde
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE plan_finde;

-- ── Tabla principal de planes ─────────────────────────────
CREATE TABLE IF NOT EXISTS planes (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  vibe        VARCHAR(50)  NOT NULL,
  entorno     VARCHAR(50)  NOT NULL,
  presupuesto VARCHAR(50)  NOT NULL,
  personas    VARCHAR(50)  NOT NULL,
  titulo      VARCHAR(150) NOT NULL,
  creado_en   DATETIME     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Tabla de actividades (sábado y domingo) ───────────────
CREATE TABLE IF NOT EXISTS actividades (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  plan_id     INT          NOT NULL,
  dia         ENUM('sabado', 'domingo') NOT NULL,
  titulo      VARCHAR(150) NOT NULL,
  emoji       VARCHAR(10)  NOT NULL,
  descripcion TEXT         NOT NULL,
  duracion    VARCHAR(50)  NOT NULL,
  coste       VARCHAR(50)  NOT NULL,
  tips        JSON,
  FOREIGN KEY (plan_id) REFERENCES planes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Datos de prueba ───────────────────────────────────────
INSERT INTO planes (vibe, entorno, presupuesto, personas, titulo) VALUES
  ('aventura',  'naturaleza', 'gratis', 'amigos',  'Aventura en la naturaleza'),
  ('relax',     'ciudad',     'medio',  'pareja',  'Fin de semana tranquilo'),
  ('cultural',  'ciudad',     'bajo',   'solo',    'Cultura y buena mesa'),
  ('social',    'ciudad',     'medio',  'amigos',  'Noche de planes con amigos'),
  ('romantico', 'naturaleza', 'alto',   'pareja',  'Escapada romántica');

INSERT INTO actividades (plan_id, dia, titulo, emoji, descripcion, duracion, coste, tips) VALUES
  (1, 'sabado',  'Ruta de senderismo', '🥾',
   'Elige un sendero cercano, prepara algo rico y disfruta de las vistas.',
   '4-6 horas', 'Gratis',
   '["Descarga la ruta en AllTrails antes de salir.", "Lleva más agua de la que creas necesitar.", "Sale temprano para evitar el calor."]'),

  (1, 'domingo', 'Ciclismo por rutas rurales', '🚴',
   'Explora caminos rurales o vías verdes cercanas en bici.',
   '3-5 horas', '€',
   '["Las vías verdes son ideales: sin coches y con buen firme.", "Lleva un parche por si acaso.", "Google Maps tiene modo ciclista."]'),

  (2, 'sabado',  'Café, libro y lluvia', '☕',
   'Encuentra una cafetería acogedora y pasa la mañana leyendo sin mirar el móvil.',
   '2-3 horas', '€',
   '["Busca una cafetería independiente.", "Silencia las notificaciones del móvil.", "Pide el café con leche de la casa."]'),

  (2, 'domingo', 'Visita a un museo', '🖼️',
   'Un buen museo te hace sentir productivo y relajado a la vez.',
   '2-3 horas', '€',
   '["Muchos museos son gratis los domingos por la tarde.", "No intentes verlo todo.", "La cafetería del museo es perfecta para cerrar la visita."]'),

  (3, 'sabado',  'Exposición temporal', '🗿',
   'Busca qué exposiciones hay en tu ciudad. Siempre hay algo interesante.',
   '2-3 horas', '€',
   '["Sigue a los museos en Instagram para enterarte de novedades.", "Lee algo sobre la expo antes de ir.", "Los jueves suele haber apertura nocturna."]'),

  (3, 'domingo', 'Tour gastronómico de tapas', '🍽️',
   'De bar en bar probando las mejores tapas de tu zona.',
   '3-4 horas', '€€',
   '["Elige un barrio concreto y hazlo a pie.", "Empieza temprano, sobre las 13:00.", "Pide siempre algo típico del bar."]'),

  (4, 'sabado',  'Noche de juegos de mesa', '🎲',
   'Reúne a la pandilla, pon aperitivos y que gane el más listo.',
   '3-5 horas', '€',
   '["Prepara la comida antes para no interrumpir las partidas.", "Los juegos de equipo crean menos tensión.", "Catan, Dobble o Uno nunca fallan."]'),

  (4, 'domingo', 'Brunch en grupo', '🥞',
   'Reserva en un brunch chulo y pasad la mañana poniendo el mundo en orden.',
   '2-3 horas', '€€',
   '["Reserva con antelación, los brunchs buenos se llenan.", "Llegad todos a la hora.", "Propón el siguiente plan al terminar."]'),

  (5, 'sabado',  'Atardecer con cena al aire libre', '🌅',
   'Busca un mirador, prepara una cena sencilla y disfrutad del atardecer juntos.',
   '3-4 horas', '€',
   '["Lleva una manta por si refresca.", "Una botella de vino y queso hacen cualquier sitio especial.", "Deja el móvil en el bolsillo."]'),

  (5, 'domingo', 'Noche de estrellas', '🌟',
   'Alejaos de las luces de la ciudad y pasad la noche mirando las estrellas.',
   'Noche', 'Gratis',
   '["La app SkyMap identifica constelaciones en tiempo real.", "Los días sin luna llena son los mejores.", "Llevad sacos de dormir, la noche refresca."]');

-- ── Tabla de usuarios ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS usuarios (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  nombre       VARCHAR(100) NOT NULL,
  email        VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  token        VARCHAR(64)  DEFAULT NULL,
  creado_en    DATETIME     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Añadir usuario_id a planes
ALTER TABLE planes
  ADD COLUMN usuario_id INT DEFAULT NULL AFTER id,
  ADD FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE;

-- Usuario de prueba: email: prueba@planfinde.com / password: 1234
INSERT INTO usuarios (nombre, email, password_hash) VALUES
  ('Usuario Prueba', 'prueba@planfinde.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

-- Asignar los planes de prueba al usuario de prueba
UPDATE planes SET usuario_id = 1;
