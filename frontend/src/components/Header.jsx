import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import "../styles/Header.css";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { estaAutenticado, usuario, cerrarSesion } = useAuth();
  const [modoOscuro, setModoOscuro] = useState(() => localStorage.getItem('modo_oscuro') === '1');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', modoOscuro ? 'dark' : 'light');
    localStorage.setItem('modo_oscuro', modoOscuro ? '1' : '0');
  }, [modoOscuro]);

  const handleLogout = () => {
    cerrarSesion();
    navigate("/auth");
  };

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="header-logo">
          Plan<span>Finde</span>
        </Link>

        {estaAutenticado ? (
          <nav className="header-nav">
            <Link
              to="/generar"
              className={`header-link ${location.pathname === "/generar" ? "activo" : ""}`}
            >
              Generar
            </Link>
            <Link
              to="/mis-planes"
              className={`header-link ${location.pathname.startsWith("/mis-planes") || location.pathname.startsWith("/plan") ? "activo" : ""}`}
            >
              Mis planes
            </Link>
            <div className="header-usuario">
              <span className="header-nombre">{usuario?.nombre}</span>
              <button className="header-logout" onClick={handleLogout}>
                Salir
              </button>
            </div>
            <div className="modo-toggle">
              <label>
                <input type="checkbox" checked={modoOscuro} onChange={() => setModoOscuro(!modoOscuro)} />
                🌙
              </label>
            </div>
          </nav>
        ) : (
          <nav className="header-nav">
            <Link to="/auth" className="header-link">
              Entrar
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
