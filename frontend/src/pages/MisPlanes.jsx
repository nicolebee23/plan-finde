import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { obtenerPlanes, eliminarPlan } from '../services/apiService';
import { VIBES, ENTORNOS } from '../data/options';
import '../styles/MisPlanes.css';

const formatearFecha = (fecha) => {
  return new Date(fecha).toLocaleDateString('es-ES', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
};

const MisPlanes = () => {
  const navigate = useNavigate();

  const [planes, setPlanes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [filtroVibe, setFiltroVibe] = useState('todos');

  // Paginación
  const [paginaActual, setPaginaActual] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [total, setTotal] = useState(0);
  const LIMITE = 6;

  useEffect(() => {
    cargarPlanes(paginaActual);
  }, [paginaActual]);

  const cargarPlanes = async (pagina) => {
    setCargando(true);
    setError(null);
    try {
      const datos = await obtenerPlanes(pagina, LIMITE);
      setPlanes(datos.planes);
      setTotalPaginas(datos.totalPaginas);
      setTotal(datos.total);
    } catch (err) {
      setError('No se pudieron cargar los planes. ¿Está el backend activo?');
    } finally {
      setCargando(false);
    }
  };

  const handleEliminar = async (id, titulo) => {
    if (!window.confirm(`¿Eliminar el plan "${titulo}"?`)) return;
    try {
      await eliminarPlan(id);
      cargarPlanes(paginaActual);
    } catch (err) {
      alert('Error al eliminar: ' + err.message);
    }
  };

  const planesFiltrados = planes.filter((plan) => {
    const coincideBusqueda =
      plan.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      plan.vibe.toLowerCase().includes(busqueda.toLowerCase());
    const coincideVibe = filtroVibe === 'todos' || plan.vibe === filtroVibe;
    return coincideBusqueda && coincideVibe;
  });

  return (
    <div className="mis-planes page">
      <div className="container">

        <div className="mis-planes-header">
          <div>
            <h2 className="mis-planes-titulo">Mis planes</h2>
            <p className="mis-planes-subtitulo">
              {total} plan{total !== 1 ? 'es' : ''} guardado{total !== 1 ? 's' : ''}
            </p>
          </div>
          <button className="btn btn-primary btn-nuevo" onClick={() => navigate('/generar')}>
            + Nuevo plan
          </button>
        </div>

        <div className="mis-planes-filtros">
          <input
            type="text"
            className="buscador"
            placeholder="Buscar por título o tipo..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <div className="filtro-vibes">
            <button
              className={`filtro-btn ${filtroVibe === 'todos' ? 'activo' : ''}`}
              onClick={() => setFiltroVibe('todos')}
            >
              Todos
            </button>
            {VIBES.map((v) => (
              <button
                key={v.id}
                className={`filtro-btn ${filtroVibe === v.id ? 'activo' : ''}`}
                style={filtroVibe === v.id ? { borderColor: v.color, color: v.color } : {}}
                onClick={() => setFiltroVibe(v.id)}
              >
                {v.emoji} {v.label}
              </button>
            ))}
          </div>
        </div>

        {cargando && (
          <div className="estado-vacio"><span className="emoji">⏳</span><p>Cargando...</p></div>
        )}

        {error && <div className="error-box">⚠️ {error}</div>}

        {!cargando && !error && planesFiltrados.length === 0 && (
          <div className="estado-vacio">
            <span className="emoji">📭</span>
            <p>{busqueda || filtroVibe !== 'todos' ? 'No hay planes que coincidan' : 'Aún no tienes planes guardados'}</p>
            {!busqueda && filtroVibe === 'todos' && (
              <button
                className="btn btn-primary"
                style={{ marginTop: '20px', width: 'auto', padding: '12px 24px' }}
                onClick={() => navigate('/generar')}
              >
                Crear mi primer plan
              </button>
            )}
          </div>
        )}

        {!cargando && !error && planesFiltrados.length > 0 && (
          <>
            <div className="planes-lista">
              {planesFiltrados.map((plan) => {
                const vibeData = VIBES.find((v) => v.id === plan.vibe);
                const entornoData = ENTORNOS.find((e) => e.id === plan.entorno);
                const sabado = plan.actividades?.find((a) => a.dia === 'sabado');
                const domingo = plan.actividades?.find((a) => a.dia === 'domingo');

                return (
                  <div
                    key={plan.id}
                    className="plan-item"
                    style={{ borderLeftColor: vibeData?.color || 'var(--border-dark)' }}
                  >
                    <div className="plan-item-top">
                      <div className="plan-item-info">
                        <span className="plan-item-badge" style={{ color: vibeData?.color }}>
                          {vibeData?.emoji} {vibeData?.label}
                          {entornoData && ` · ${entornoData.emoji} ${entornoData.label}`}
                        </span>
                        <h3 className="plan-item-titulo">{plan.titulo}</h3>
                        <p className="plan-item-fecha">{formatearFecha(plan.creado_en)}</p>
                      </div>
                      <div className="plan-item-acciones">
                        <button className="btn-sm" onClick={() => navigate(`/plan/${plan.id}`)}>Ver</button>
                        <button className="btn-sm" onClick={() => navigate(`/plan/${plan.id}/editar`)}>✏️</button>
                        <button className="btn-sm btn-sm-danger" onClick={() => handleEliminar(plan.id, plan.titulo)}>🗑</button>
                      </div>
                    </div>
                    {sabado && domingo && (
                      <div className="plan-item-preview">
                        <span>{sabado.emoji} {sabado.titulo}</span>
                        <span className="sep">·</span>
                        <span>{domingo.emoji} {domingo.titulo}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Paginación */}
            {totalPaginas > 1 && (
              <div className="paginacion">
                <button
                  className="pag-btn"
                  onClick={() => setPaginaActual((p) => p - 1)}
                  disabled={paginaActual === 1}
                >
                  ← Anterior
                </button>
                <div className="pag-numeros">
                  {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((num) => (
                    <button
                      key={num}
                      className={`pag-num ${num === paginaActual ? 'activo' : ''}`}
                      onClick={() => setPaginaActual(num)}
                    >
                      {num}
                    </button>
                  ))}
                </div>
                <button
                  className="pag-btn"
                  onClick={() => setPaginaActual((p) => p + 1)}
                  disabled={paginaActual === totalPaginas}
                >
                  Siguiente →
                </button>
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
};

export default MisPlanes;
