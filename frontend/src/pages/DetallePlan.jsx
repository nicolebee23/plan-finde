import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { obtenerPlan, eliminarPlan } from '../services/apiService';
import { VIBES, ENTORNOS, PRESUPUESTOS, PERSONAS } from '../data/options';
import PlanCard from '../components/PlanCard';
import '../styles/DetallePlan.css';

const formatearFecha = (fecha) => {
  return new Date(fecha).toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

const DetallePlan = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [plan, setPlan] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarPlan = async () => {
      setCargando(true);
      setError(null);
      try {
        const datos = await obtenerPlan(id);
        setPlan(datos);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    cargarPlan();
  }, [id]);

  const handleEliminar = async () => {
    if (!window.confirm(`¿Eliminar el plan "${plan.titulo}"?`)) return;
    try {
      await eliminarPlan(id);
      navigate('/mis-planes');
    } catch (err) {
      alert('Error al eliminar: ' + err.message);
    }
  };

  const handleImprimir = () => {
    window.print();
  };

  const handleCopiar = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      alert('Enlace copiado al portapapeles');
    });
  };

  if (cargando) {
    return (
      <div className="page">
        <div className="container">
          <div className="estado-vacio">
            <span className="emoji">⏳</span>
            <p>Cargando plan...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <div className="container">
          <div className="error-box">⚠️ {error}</div>
          <button className="btn-sm" onClick={() => navigate('/mis-planes')}>
            ← Volver
          </button>
        </div>
      </div>
    );
  }

  if (!plan) return null;

  const vibeData = VIBES.find((v) => v.id === plan.vibe);
  const entornoData = ENTORNOS.find((e) => e.id === plan.entorno);
  const presupuestoData = PRESUPUESTOS.find((p) => p.id === plan.presupuesto);
  const personasData = PERSONAS.find((p) => p.id === plan.personas);
  const sabado = plan.actividades?.find((a) => a.dia === 'sabado');
  const domingo = plan.actividades?.find((a) => a.dia === 'domingo');

  return (
    <div className="detalle page">
      <div className="container">

        <button className="btn-sm detalle-volver" onClick={() => navigate('/mis-planes')}>
          ← Mis planes
        </button>

        <div className="detalle-header animar-entrada">
          <span
            className="detalle-badge"
            style={{ color: vibeData?.color, borderColor: vibeData?.color }}
          >
            {vibeData?.emoji} {vibeData?.label}
            {entornoData && ` · ${entornoData.emoji} ${entornoData.label}`}
            {personasData && ` · ${personasData.emoji} ${personasData.label}`}
            {presupuestoData && ` · ${presupuestoData.emoji}`}
          </span>
          <h2 className="detalle-titulo">{plan.titulo}</h2>
          <p className="detalle-fecha">{formatearFecha(plan.creado_en)}</p>
        </div>

        <div className="detalle-planes animar-entrada">
          {sabado && <PlanCard dia="SÁBADO" plan={sabado} color={vibeData?.color} />}
          {domingo && <PlanCard dia="DOMINGO" plan={domingo} color={vibeData?.color} />}
        </div>

        <div className="acciones-row">
          <button
            className="btn-sm-accent"
            style={{ backgroundColor: vibeData?.color || 'var(--text)', flex: 1 }}
            onClick={() => navigate(`/plan/${id}/editar`)}
          >
            ✏️ Editar plan
          </button>
          <button className="btn-sm" onClick={handleCopiar}>
            🔗 Copiar enlace
          </button>
          <button className="btn-sm" onClick={handleImprimir}>
            📄 Imprimir/Descargar
          </button>
          <button className="btn-sm btn-sm-danger" onClick={handleEliminar}>
            🗑 Eliminar
          </button>
        </div>

      </div>
    </div>
  );
};

export default DetallePlan;
