# Plan Finde 🗓️

Aplicación web de gestión de planes para el fin de semana. Permite registrarse, iniciar sesión, y gestionar planes personalizados de dos días con actividades, duración, coste y consejos prácticos.

---

## Tecnologías

| Capa | Tecnología |
|------|-----------|
| Frontend | React 18, React Router v6, Vite, CSS |
| Backend | PHP 8 (XAMPP), API REST |
| Base de datos | MySQL |

---

## Estructura del proyecto

```
plan-finde/
├── README.md
├── database.sql               ← Script BD con datos de prueba
├── backend/
│   ├── .htaccess              ← CORS headers
│   ├── config/
│   │   ├── database.php       ← Conexión MySQL
│   │   └── helpers.php        ← CORS, JSON, verificación de token
│   └── api/
│       ├── registro.php       ← POST /api/registro.php
│       ├── login.php          ← POST /api/login.php
│       ├── planes.php         ← GET (paginado) + POST
│       └── plan.php           ← GET + PUT + DELETE por ID
└── frontend/
    └── src/
        ├── pages/             ← Auth, Home, Generador, MisPlanes, DetallePlan, FormularioPlan
        ├── components/        ← Header, PlanCard, OptionCard, Spinner
        ├── services/          ← apiService.js, planService.js
        ├── hooks/             ← useAuth.js, useLocalStorage.js
        ├── data/              ← options.js
        └── styles/            ← CSS por componente
```

---

## Instalación

### Requisitos
- XAMPP (Apache + MySQL activos)
- Node.js 18+

### 1. Base de datos

1. Abre `http://localhost/phpmyadmin`
2. Importar → selecciona `database.sql` → Ejecutar

### 2. Backend

Copia la carpeta `backend` a:
```
C:/xampp/htdocs/plan-finde/backend/
```

Comprueba que funciona:
```
http://localhost/plan-finde/backend/api/login.php
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Abre `http://localhost:5173`

---

## Endpoints de la API

| Método | Endpoint | Auth | Descripción |
|--------|----------|------|-------------|
| POST | `/api/registro.php` | No | Registro de usuario |
| POST | `/api/login.php` | No | Login, devuelve token |
| GET | `/api/planes.php?pagina=1&limite=6` | Sí | Listado paginado |
| POST | `/api/planes.php` | Sí | Crear plan |
| GET | `/api/plan.php?id=1` | Sí | Obtener plan |
| PUT | `/api/plan.php?id=1` | Sí | Actualizar plan |
| DELETE | `/api/plan.php?id=1` | Sí | Eliminar plan |

Las rutas con Auth requieren el header: `Authorization: Bearer {token}`

---

## Cuenta de prueba

```
Email:      prueba@planfinde.com
Contraseña: 1234
```

---

## Funcionalidades

- **Registro y login** con token de sesión guardado en localStorage
- **Rutas protegidas** — redirige a login si no hay sesión activa
- **Logout automático** cuando el token expira o es inválido
- **Página 404 personalizada** para rutas inexistentes
- **Pie de página** con enlaces y año actual, mejora la percepción profesional
- **Generador automático** de planes por tipo, entorno, presupuesto y compañía
- **CRUD completo** — crear, ver, editar y eliminar planes
- **Búsqueda y filtrado** por texto y tipo de plan
- **Paginación** — 6 planes por página
- **Validación de formularios** con errores por campo
- **Diseño responsive** adaptado a móvil y escritorio
- **Manejo de errores** en todas las peticiones al backend
- **Modo oscuro** con interruptor y persistencia
- **Imprimir/Descargar planes** a PDF directamente desde la vista de detalle
- **Copiar enlace** para compartir planes rápidamente
- **Soporte offline básico** mediante service worker (PWA light)
