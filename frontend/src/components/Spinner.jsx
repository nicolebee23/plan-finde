import "../styles/Spinner.css";

const Spinner = () => {
  return (
    <div className="spinner-wrap">
      <div className="spinner-puntos">
        <span style={{ animationDelay: "0s" }}>✦</span>
        <span style={{ animationDelay: "0.22s" }}>✧</span>
        <span style={{ animationDelay: "0.44s" }}>✦</span>
      </div>
      <p className="spinner-texto">La IA está montando tu plan perfecto...</p>
    </div>
  );
};

export default Spinner;
