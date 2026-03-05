import "../styles/OptionCard.css";

const OptionCard = ({ item, seleccionado, colorAccent, onClick, mostrarDesc }) => {
  return (
    <button
      className={`option-card ${seleccionado ? "seleccionado" : ""}`}
      style={{
        borderColor: seleccionado ? colorAccent || "#fff" : "transparent",
        backgroundColor: seleccionado
          ? (colorAccent || "#ffffff") + "18"
          : "transparent",
      }}
      onClick={onClick}
    >
      <span className="option-emoji">{item.emoji}</span>
      <span className="option-label">{item.label}</span>
      {mostrarDesc && item.desc && (
        <span className="option-desc">{item.desc}</span>
      )}
    </button>
  );
};

export default OptionCard;
