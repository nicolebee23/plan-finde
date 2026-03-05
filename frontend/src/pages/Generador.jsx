import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { VIBES, ENTORNOS, PRESUPUESTOS, PERSONAS } from "../data/options";
import { generarPlan } from "../services/planService";
import { crearPlan } from "../services/apiService";
import OptionCard from "../components/OptionCard";
import PlanCard from "../components/PlanCard";
import Spinner from "../components/Spinner";
import "../styles/Generador.css";

const Generador = () => {
  const navigate = useNavigate();

  const [vibe, setVibe] = useState(null);
  const [entorno, setEntorno] = useState(null);
  const [presupuesto, setPresupuesto] = useState(null);
  const [personas, setPersonas] = useState(null);

  const [planActual, setPlanActual] = useState(null);
  const [preferenciasActuales, setPreferenciasActuales] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);

  const vibeData = VIBES.find((v) => v.id === vibe);
  const puedeGenerar = vibe && entorno && presupuesto && personas;

  const handleGenerar = async (preferencias) => {
    setCargando(true);
    setError(null);
    setPlanActual(null);
    setPreferenciasActuales(preferencias);

    try {
      const plan = await generarPlan(preferencias);
      setPlanActual(plan);
    } catch (err) {
      setError("No se pudo generar el plan. Inténtalo de nuevo.");
    } finally {
      setCargando(false);
    }
  };

  const handleSubmit = () => {
    handleGenerar({ vibe, entorno, presupuesto, personas });
  };

  const handleSorpresa = () => {
    const rv = VIBES[Math.floor(Math.random() * VIBES.length)].id;
    const re = ENTORNOS[Math.floor(Math.random() * 2)].id;
    const rp = PRESUPUESTOS[Math.floor(Math.random() * PRESUPUESTOS.length)].id;
    const rpe = PERSONAS[Math.floor(Math.random() * PERSONAS.length)].id;
    setVibe(rv); setEntorno(re); setPresupuesto(rp); setPersonas(rpe);
    handleGenerar({ vibe: rv, entorno: re, presupuesto: rp, personas: rpe });
  };

  const handleGuardar = async () => {
    if (!planActual || !preferenciasActuales) return;
    setGuardando(true);
    setError(null);

    const vibeData = VIBES.find((v) => v.id === preferenciasActuales.vibe);

    const datos = {
      ...preferenciasActuales,
      titulo: `${vibeData?.label} — ${planActual.sabado.titulo}`,
      actividades: [
        {
          dia: "sabado",
          titulo: planActual.sabado.titulo,
          emoji: planActual.sabado.emoji,
          descripcion: planActual.sabado.desc,
          duracion: planActual.sabado.duracion,
          coste: planActual.sabado.coste,
          tips: planActual.sabado.tips,
        },
        {
          dia: "domingo",
          titulo: planActual.domingo.titulo,
          emoji: planActual.domingo.emoji,
          descripcion: planActual.domingo.desc,
          duracion: planActual.domingo.duracion,
          coste: planActual.domingo.coste,
          tips: planActual.domingo.tips,
        },
      ],
    };

    try {
      const resultado = await crearPlan(datos);
      navigate(`/plan/${resultado.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  };

  const handleVolver = () => {
    setPlanActual(null);
    setError(null);
  };

  if (cargando) {
    return (
      <div className="page">
        <div className="container">
          <Spinner />
        </div>
      </div>
    );
  }

  if (planActual && preferenciasActuales) {
    const vibeActual = VIBES.find((v) => v.id === preferenciasActuales.vibe);

    return (
      <div className="generador page">
        <div className="container">
          <div className="resultado animar-entrada">
            <div className="resultado-header">
              <span
                className="resultado-badge"
                style={{ color: vibeActual?.color, borderColor: vibeActual?.color }}
              >
                {vibeActual?.emoji} {vibeActual?.label}
                {" · "}
                {ENTORNOS.find((e) => e.id === preferenciasActuales.entorno)?.label}
                {" · "}
                {PERSONAS.find((p) => p.id === preferenciasActuales.personas)?.label}
              </span>
              <h2 className="resultado-titulo">Tu finde perfecto</h2>
            </div>

            <div className="planes">
              <PlanCard dia="SÁBADO" plan={planActual.sabado} color={vibeActual?.color} />
              <PlanCard dia="DOMINGO" plan={planActual.domingo} color={vibeActual?.color} />
            </div>

            {error && <div className="error-box">⚠️ {error}</div>}

            <div className="acciones-row">
              <button
                className="btn-sm-accent"
                style={{ backgroundColor: vibeActual?.color, flex: 1 }}
                onClick={handleGuardar}
                disabled={guardando}
              >
                {guardando ? "Guardando..." : "💾 Guardar plan"}
              </button>
              <button
                className="btn-sm"
                onClick={() => handleGenerar(preferenciasActuales)}
              >
                🔀 Otro
              </button>
              <button className="btn-sm" onClick={handleVolver}>
                ← Cambiar
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="generador page">
      <div className="container">
        <div className="generador-header">
          <h2 className="generador-titulo">Crea tu plan</h2>
          <p className="generador-subtitulo">
            Elige tus preferencias y te montamos el finde perfecto
          </p>
        </div>

        {error && <div className="error-box">⚠️ {error}</div>}

        <div className="seccion">
          <span className="seccion-label">¿Qué rollo te apetece?</span>
          <div className="grid-2">
            {VIBES.map((v) => (
              <OptionCard key={v.id} item={v} seleccionado={vibe === v.id}
                colorAccent={v.color} onClick={() => setVibe(v.id)} mostrarDesc={true} />
            ))}
          </div>
        </div>

        <div className="seccion">
          <span className="seccion-label">¿Dónde prefieres?</span>
          <div className="grid-3">
            {ENTORNOS.map((e) => (
              <OptionCard key={e.id} item={e} seleccionado={entorno === e.id}
                colorAccent={vibeData?.color} onClick={() => setEntorno(e.id)} />
            ))}
          </div>
        </div>

        <div className="seccion">
          <span className="seccion-label">¿Cuánto quieres gastar?</span>
          <div className="grid-4">
            {PRESUPUESTOS.map((p) => (
              <OptionCard key={p.id} item={p} seleccionado={presupuesto === p.id}
                colorAccent={vibeData?.color} onClick={() => setPresupuesto(p.id)} mostrarDesc={true} />
            ))}
          </div>
        </div>

        <div className="seccion">
          <span className="seccion-label">¿Con quién?</span>
          <div className="grid-4">
            {PERSONAS.map((p) => (
              <OptionCard key={p.id} item={p} seleccionado={personas === p.id}
                colorAccent={vibeData?.color} onClick={() => setPersonas(p.id)} />
            ))}
          </div>
        </div>

        <button className="btn btn-primary" onClick={handleSubmit} disabled={!puedeGenerar}>
          Generar mi plan →
        </button>
        <button className="btn-outline" onClick={handleSorpresa}>
          🎲 Sorpréndeme — elige todo al azar
        </button>
      </div>
    </div>
  );
};

export default Generador;