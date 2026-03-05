import { useNavigate } from 'react-router-dom';
import '../styles/NotFound.css';

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="not-found page">
      <div className="container">
        <h1>404</h1>
        <p>Página no encontrada.</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Volver al inicio</button>
      </div>
    </div>
  );
};

export default NotFound;
