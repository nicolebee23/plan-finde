import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { obtenerPlan, crearPlan, actualizarPlan } from '../services/apiService';
import { VIBES, ENTORNOS, PRESUPUESTOS, PERSONAS } from '../data/options';
import OptionCard from '../components/OptionCard';
import '../styles/FormularioPlan.css';

const actividadVacia = (dia) => ({
  dia,
  titulo: '',
  emoji: '📅',
  descripcion: '',
  duracion: '',
  coste: '',
  tips: ['', '', ''],
});

const FormularioPlan = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const esEdicion = Boolean(id);

  const [vibe, setVibe] = useState('aventura');
  const [entorno, setEntorno] = useState('ciudad');
  const [presupuesto, setPresupuesto] = useState('medio');
  const [personas, setPersonas] = useState('amigos');
  const [titulo, setTitulo] = useState('');
  const [sabado, setSabado] = useState(actividadVacia('sabado'));
  const [domingo, setDomingo] = useState(actividadVacia('domingo'));

  const [cargando, setCargando] = useState(false);
  const [cargandoDatos, setCargandoDatos] = useState(esEdicion);
  const [errores, setErrores] = useState({});
  const [error, setError] = useState(null);

  // Si es edición, cargar los datos del plan
  useEffect(() => {
    if (!esEdicion) return;

    const cargarDatos = async () => {
      try {
        const plan = await obtenerPlan(id);
        setVibe(plan.vibe);
        setEntorno(plan.entorno);
        setPresupuesto(plan.presupuesto);
        setPersonas(plan.personas);
        setTitulo(plan.titulo);

        const actSabado = plan.actividades?.find((a) => a.dia === 'sabado');
        const actDomingo = plan.actividades?.find((a) => a.dia === 'domingo');

        if (actSabado) {
          setSabado({ ...actSabado, tips: actSabado.tips?.length ? actSabado.tips : ['', '', ''] });
        }
        if (actDomingo) {
          setDomingo({ ...actDomingo, tips: actDomingo.tips?.length ? actDomingo.tips : ['', '', ''] });
        }
      } catch (err) {
        setError('No se pudo cargar el plan para editar.');
      } finally {
        setCargandoDatos(false);
      }
    };

    cargarDatos();
  }, [id]);

  const actualizarActividad = (dia, campo, valor) => {
    const setter = dia === 'sabado' ? setSabado : setDomingo;
    setter((prev) => ({ ...prev, [campo]: valor }));
  };

  const actualizarTip = (dia, index, valor) => {
    const setter = dia === 'sabado' ? setSabado : setDomingo;
    setter((prev) => {
      const nuevosTips = [...prev.tips];
      nuevosTips[index] = valor;
      return { ...prev, tips: nuevosTips };
    });
  };

  const validar = () => {
    const nuevosErrores = {};
    if (!titulo.trim()) nuevosErrores.titulo = 'El título es obligatorio';
    if (!sabado.titulo.trim()) nuevosErrores.sabadoTitulo = 'El título del sábado es obligatorio';
    if (!sabado.descripcion.trim()) nuevosErrores.sabadoDesc = 'La descripción del sábado es obligatoria';
    if (!domingo.titulo.trim()) nuevosErrores.domingoTitulo = 'El título del domingo es obligatorio';
    if (!domingo.descripcion.trim()) nuevosErrores.domingoDesc = 'La descripción del domingo es obligatoria';
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validar()) return;

    setCargando(true);
    setError(null);

    const datos = {
      vibe,
      entorno,
      presupuesto,
      personas,
      titulo: titulo.trim(),
      actividades: [
        { ...sabado, tips: sabado.tips.filter((t) => t.trim()) },
        { ...domingo, tips: domingo.tips.filter((t) => t.trim()) },
      ],
    };

    try {
      if (esEdicion) {
        await actualizarPlan(id, datos);
        navigate(`/plan/${id}`);
      } else {
        const resultado = await crearPlan(datos);
        navigate(`/plan/${resultado.id}`);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  const vibeData = VIBES.find((v) => v.id === vibe);

  if (cargandoDatos) {
    return (
      <div className="page">
        <div className="container">
          <div className="estado-vacio">
            <span className="emoji">⏳</span>
            <p>Cargando datos...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="formulario-plan page">
      <div className="container">

        <div className="form-header">
          <h2 className="form-titulo">
            {esEdicion ? 'Editar plan' : 'Crear plan'}
          </h2>
          <p className="form-subtitulo">
            {esEdicion ? 'Modifica los datos del plan' : 'Rellena los datos para crear un plan personalizado'}
          </p>
        </div>

        {error && <div className="error-box">⚠️ {error}</div>}

        <form onSubmit={handleSubmit}>

          {/* Título del plan */}
          <div className="seccion">
            <span className="seccion-label">Título del plan</span>
            <input
              type="text"
              className={`form-input ${errores.titulo ? 'input-error' : ''}`}
              placeholder="Ej: Aventura de fin de semana"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
            />
            {errores.titulo && <span className="error-campo">{errores.titulo}</span>}
          </div>

          {/* Vibe */}
          <div className="seccion">
            <span className="seccion-label">Tipo de plan</span>
            <div className="grid-2">
              {VIBES.map((v) => (
                <OptionCard
                  key={v.id}
                  item={v}
                  seleccionado={vibe === v.id}
                  colorAccent={v.color}
                  onClick={() => setVibe(v.id)}
                  mostrarDesc={true}
                />
              ))}
            </div>
          </div>

          {/* Entorno */}
          <div className="seccion">
            <span className="seccion-label">Entorno</span>
            <div className="grid-3">
              {ENTORNOS.filter((e) => e.id !== 'cualquiera').map((e) => (
                <OptionCard
                  key={e.id}
                  item={e}
                  seleccionado={entorno === e.id}
                  colorAccent={vibeData?.color}
                  onClick={() => setEntorno(e.id)}
                />
              ))}
            </div>
          </div>

          {/* Presupuesto y personas */}
          <div className="form-fila-doble">
            <div className="seccion">
              <span className="seccion-label">Presupuesto</span>
              <div className="grid-4">
                {PRESUPUESTOS.map((p) => (
                  <OptionCard
                    key={p.id}
                    item={p}
                    seleccionado={presupuesto === p.id}
                    colorAccent={vibeData?.color}
                    onClick={() => setPresupuesto(p.id)}
                  />
                ))}
              </div>
            </div>
            <div className="seccion">
              <span className="seccion-label">¿Con quién?</span>
              <div className="grid-4">
                {PERSONAS.map((p) => (
                  <OptionCard
                    key={p.id}
                    item={p}
                    seleccionado={personas === p.id}
                    colorAccent={vibeData?.color}
                    onClick={() => setPersonas(p.id)}
                  />
                ))}
              </div>
            </div>
          </div>

          <hr className="divisor" />

          {/* Actividades: sábado y domingo */}
          {['sabado', 'domingo'].map((dia) => {
            const actividad = dia === 'sabado' ? sabado : domingo;
            const setActividad = dia === 'sabado' ? setSabado : setDomingo;

            return (
              <div key={dia} className="actividad-seccion">
                <h3 className="actividad-dia">
                  {dia === 'sabado' ? '📅 Sábado' : '📅 Domingo'}
                </h3>

                <div className="form-fila">
                  <div className="seccion">
                    <span className="seccion-label">Emoji</span>
                    <input
                      type="text"
                      className="form-input form-input-emoji"
                      value={actividad.emoji}
                      onChange={(e) => actualizarActividad(dia, 'emoji', e.target.value)}
                      maxLength={2}
                    />
                  </div>
                  <div className="seccion" style={{ flex: 1 }}>
                    <span className="seccion-label">Título de la actividad</span>
                    <input
                      type="text"
                      className={`form-input ${errores[`${dia}Titulo`] ? 'input-error' : ''}`}
                      placeholder="Ej: Ruta de senderismo"
                      value={actividad.titulo}
                      onChange={(e) => actualizarActividad(dia, 'titulo', e.target.value)}
                    />
                    {errores[`${dia}Titulo`] && (
                      <span className="error-campo">{errores[`${dia}Titulo`]}</span>
                    )}
                  </div>
                </div>

                <div className="seccion">
                  <span className="seccion-label">Descripción</span>
                  <textarea
                    className={`form-textarea ${errores[`${dia}Desc`] ? 'input-error' : ''}`}
                    placeholder="Describe la actividad en 2-3 frases..."
                    value={actividad.descripcion}
                    onChange={(e) => actualizarActividad(dia, 'descripcion', e.target.value)}
                    rows={3}
                  />
                  {errores[`${dia}Desc`] && (
                    <span className="error-campo">{errores[`${dia}Desc`]}</span>
                  )}
                </div>

                <div className="form-fila">
                  <div className="seccion" style={{ flex: 1 }}>
                    <span className="seccion-label">Duración</span>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Ej: 3-4 horas"
                      value={actividad.duracion}
                      onChange={(e) => actualizarActividad(dia, 'duracion', e.target.value)}
                    />
                  </div>
                  <div className="seccion" style={{ flex: 1 }}>
                    <span className="seccion-label">Coste</span>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Ej: €€ o Gratis"
                      value={actividad.coste}
                      onChange={(e) => actualizarActividad(dia, 'coste', e.target.value)}
                    />
                  </div>
                </div>

                <div className="seccion">
                  <span className="seccion-label">Consejos (opcionales)</span>
                  {actividad.tips.map((tip, index) => (
                    <input
                      key={index}
                      type="text"
                      className="form-input form-input-tip"
                      placeholder={`Consejo ${index + 1}`}
                      value={tip}
                      onChange={(e) => actualizarTip(dia, index, e.target.value)}
                    />
                  ))}
                </div>
              </div>
            );
          })}

          <hr className="divisor" />

          {/* Botones */}
          <div className="form-botones">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={cargando}
              style={{ margin: 0 }}
            >
              {cargando
                ? 'Guardando...'
                : esEdicion
                ? 'Guardar cambios'
                : 'Crear plan'}
            </button>
            <button
              type="button"
              className="btn-outline"
              style={{ margin: 0 }}
              onClick={() => navigate(esEdicion ? `/plan/${id}` : '/mis-planes')}
            >
              Cancelar
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default FormularioPlan;
