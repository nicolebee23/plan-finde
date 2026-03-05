const BASE_URL = 'http://localhost/plan-finde-full/backend/api';

const CLAVE_TOKEN = 'planfinde_token';
const CLAVE_USUARIO = 'planfinde_usuario';

const getToken = () => localStorage.getItem(CLAVE_TOKEN);

// Si no hay token devolvemos un objeto básico (sin Autorization).
const cabeceras = () => {
  const h = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
};

// limpia la sesión local y avisa a los hooks
// también redirige al formulario de autenticación para forzar re-login
const logout = () => {
  localStorage.removeItem(CLAVE_TOKEN);
  localStorage.removeItem(CLAVE_USUARIO);
  window.dispatchEvent(new Event('storage-auth'));
  if (window.location.pathname !== '/auth') {
    window.location.href = '/auth';
  }
};

// procesador común de respuestas; se encarga de 401
const handleResponse = async (respuesta) => {
  const json = await respuesta.json();
  if (respuesta.status === 401) {
    // token inválido/expirado: limpiamos sesión, redirigimos y notificamos
    logout();
    // el usuario ya está siendo enviado a /auth, no hace falta capturar
    throw new Error(json.error || 'No autorizado. Inicia sesión de nuevo.');
  }
  if (!respuesta.ok) {
    throw new Error(json.error || 'Error en la petición');
  }
  return json;
};

// ── Auth ──────────────────────────────────────
export const registrarse = async (datos) => {
  const respuesta = await fetch(`${BASE_URL}/registro.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  });
  return handleResponse(respuesta);
};

export const iniciarSesion = async (datos) => {
  const respuesta = await fetch(`${BASE_URL}/login.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  });
  return handleResponse(respuesta);
};

// ── Planes ────────────────────────────────────
export const obtenerPlanes = async (pagina = 1, limite = 6) => {
  if (!getToken()) throw new Error('No estás autenticado.');
  const respuesta = await fetch(
    `${BASE_URL}/planes.php?pagina=${pagina}&limite=${limite}`,
    { headers: cabeceras() }
  );
  return handleResponse(respuesta);
};

export const obtenerPlan = async (id) => {
  if (!getToken()) throw new Error('No estás autenticado.');
  const respuesta = await fetch(`${BASE_URL}/plan.php?id=${id}`, {
    headers: cabeceras(),
  });
  return handleResponse(respuesta);
};

export const crearPlan = async (datos) => {
  if (!getToken()) throw new Error('No estás autenticado.');
  const respuesta = await fetch(`${BASE_URL}/planes.php`, {
    method: 'POST',
    headers: cabeceras(),
    body: JSON.stringify(datos),
  });
  return handleResponse(respuesta);
};

export const actualizarPlan = async (id, datos) => {
  if (!getToken()) throw new Error('No estás autenticado.');
  const respuesta = await fetch(`${BASE_URL}/plan.php?id=${id}`, {
    method: 'PUT',
    headers: cabeceras(),
    body: JSON.stringify(datos),
  });
  return handleResponse(respuesta);
};

export const eliminarPlan = async (id) => {
  if (!getToken()) throw new Error('No estás autenticado.');
  const respuesta = await fetch(`${BASE_URL}/plan.php?id=${id}`, {
    method: 'DELETE',
    headers: cabeceras(),
  });
  return handleResponse(respuesta);
};
