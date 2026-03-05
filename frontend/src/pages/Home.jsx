import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

const Home = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="home page">
      <div className="container">

        <div className="home-hero">
          {/* Elemento decorativo de fondo con parallax más rápido */}
          <div
            className="home-deco-circulo"
            style={{ transform: `translateY(${scrollY * 0.4}px)` }}
          />
          <div
            className="home-deco-linea"
            style={{ transform: `translateY(${scrollY * 0.2}px)` }}
          />

          {/* Eyebrow con parallax sutil */}
          <span
            className="home-eyebrow"
            style={{ transform: `translateY(${scrollY * 0.15}px)` }}
          >
            Generador de planes
          </span>

          {/* Título principal con parallax suave */}
          <h1
            className="home-titulo"
            style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          >
            Plan<br />
            <span>Finde</span>
          </h1>

          {/* Subtítulo y botones con parallax mínimo */}
          <div
            className="home-hero-bottom"
            style={{ transform: `translateY(${scrollY * 0.05}px)` }}
          >
            <p className="home-subtitulo">
              Dinos lo que te apetece y te montamos el plan perfecto
              para el fin de semana. Sin pensar, sin agobiarse.
            </p>
            <div className="home-acciones">
              <button
                className="btn btn-primary"
                onClick={() => navigate("/generar")}
              >
                ✨ Generar mi plan
              </button>
              <button
                className="btn-outline"
                onClick={() => navigate("/mis-planes")}
              >
                Ver historial
              </button>
            </div>
          </div>
        </div>

        <div className="home-features">
          <div className="feature-card">
            <span className="feature-numero">01</span>
            <h3>6 tipos de plan</h3>
            <p>Aventura, relax, social, cultural, romántico o familiar.</p>
          </div>
          <div className="feature-card">
            <span className="feature-numero">02</span>
            <h3>Planes curados</h3>
            <p>Sugerencias reales con consejos prácticos incluidos.</p>
          </div>
          <div className="feature-card">
            <span className="feature-numero">03</span>
            <h3>Historial guardado</h3>
            <p>Tus últimos 20 planes siempre disponibles.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;
