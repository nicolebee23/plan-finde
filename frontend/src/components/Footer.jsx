import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>PlanFinde &copy; {new Date().getFullYear()}. Todos los derechos reservados.</p>
        <nav className="footer-nav">
          <a href="/" aria-label="Inicio">Inicio</a>
          <a href="/auth" aria-label="Entrar">Entrar</a>
          <a href="/mis-planes" aria-label="Mis planes">Mis planes</a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
