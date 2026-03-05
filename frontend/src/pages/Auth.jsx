import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registrarse, iniciarSesion } from "../services/apiService";
import useAuth from "../hooks/useAuth";
import "../styles/Auth.css";

const Auth = () => {
  const navigate = useNavigate();
  const { iniciarSesion: guardarSesion } = useAuth();

  const [modo, setModo] = useState("login"); // "login" | "registro"
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errores, setErrores] = useState({});
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const validar = () => {
    const nuevosErrores = {};
    if (modo === "registro" && !nombre.trim()) {
      nuevosErrores.nombre = "El nombre es obligatorio";
    }
    if (!email.trim()) {
      nuevosErrores.email = "El email es obligatorio";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      nuevosErrores.email = "El email no es válido";
    }
    if (!password) {
      nuevosErrores.password = "La contraseña es obligatoria";
    } else if (password.length < 4) {
      nuevosErrores.password = "Mínimo 4 caracteres";
    }
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validar()) return;

    setCargando(true);
    setError(null);

    try {
      let resultado;
      if (modo === "registro") {
        resultado = await registrarse({ nombre, email, password });
      } else {
        resultado = await iniciarSesion({ email, password });
      }
      guardarSesion(resultado.token, resultado.usuario);
      navigate("/mis-planes");
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="auth page">
      <div className="container">
        <div className="auth-card animar-entrada">

          <div className="auth-header">
            <h1 className="auth-titulo">
              Plan<span>Finde</span>
            </h1>
            <p className="auth-subtitulo">
              {modo === "login"
                ? "Inicia sesión para ver tus planes"
                : "Crea tu cuenta para empezar"}
            </p>
          </div>

          <div className="auth-tabs">
            <button
              className={`auth-tab ${modo === "login" ? "activo" : ""}`}
              onClick={() => { setModo("login"); setErrores({}); setError(null); }}
            >
              Iniciar sesión
            </button>
            <button
              className={`auth-tab ${modo === "registro" ? "activo" : ""}`}
              onClick={() => { setModo("registro"); setErrores({}); setError(null); }}
            >
              Registrarse
            </button>
          </div>

          {error && <div className="error-box">⚠️ {error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">

            {modo === "registro" && (
              <div className="auth-campo">
                <label className="auth-label">Nombre</label>
                <input
                  type="text"
                  className={`form-input ${errores.nombre ? "input-error" : ""}`}
                  placeholder="Tu nombre"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
                {errores.nombre && <span className="error-campo">{errores.nombre}</span>}
              </div>
            )}

            <div className="auth-campo">
              <label className="auth-label">Email</label>
              <input
                type="email"
                className={`form-input ${errores.email ? "input-error" : ""}`}
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errores.email && <span className="error-campo">{errores.email}</span>}
            </div>

            <div className="auth-campo">
              <label className="auth-label">Contraseña</label>
              <input
                type="password"
                className={`form-input ${errores.password ? "input-error" : ""}`}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errores.password && <span className="error-campo">{errores.password}</span>}
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={cargando}
              style={{ marginTop: "8px" }}
            >
              {cargando
                ? "Cargando..."
                : modo === "login"
                ? "Entrar →"
                : "Crear cuenta →"}
            </button>

          </form>

          {modo === "login" && (
            <p className="auth-hint">
              Cuenta de prueba: <strong>prueba@planfinde.com</strong> / <strong>1234</strong>
            </p>
          )}

        </div>
      </div>
    </div>
  );
};

export default Auth;
