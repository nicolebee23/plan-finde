import "../styles/PlanCard.css";

const PlanCard = ({ dia, plan, color }) => {
  return (
    <div className="plan-card animar-entrada" style={{ borderLeftColor: color || "#ffffff55" }}>
      <span className="plan-dia">{dia}</span>

      <div className="plan-top">
        <span className="plan-emoji">{plan.emoji}</span>
        <div className="plan-info">
          <h3 className="plan-titulo">{plan.titulo}</h3>
          <div className="plan-meta">
            <span className="plan-tag">⏱ {plan.duracion}</span>
            <span className="plan-tag">💰 {plan.coste}</span>
          </div>
        </div>
      </div>

      <p className="plan-desc">{plan.desc}</p>

      {plan.tips && plan.tips.length > 0 && (
        <div className="plan-tips">
          <span className="plan-tips-titulo">💡 Consejos</span>
          {plan.tips.map((tip, index) => (
            <p key={index} className="plan-tip">
              · {tip}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

export default PlanCard;
