import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import useAuth from "./hooks/useAuth";
import Header from "./components/Header";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Generador from "./pages/Generador";
import MisPlanes from "./pages/MisPlanes";
import DetallePlan from "./pages/DetallePlan";
import FormularioPlan from "./pages/FormularioPlan";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";
import "./styles/global.css";

// Ruta protegida: redirige a /auth si no hay sesión
const RutaProtegida = ({ children }) => {
  const { estaAutenticado } = useAuth();
  return estaAutenticado ? children : <Navigate to="/auth" replace />;
};

const App = () => {
  useEffect(() => {
    const dark = localStorage.getItem('modo_oscuro') === '1';
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, []);

  return (
    <BrowserRouter>
      <Header />
      <div className="app-wrapper">
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />

        <Route path="/generar" element={
          <RutaProtegida><Generador /></RutaProtegida>
        } />
        <Route path="/mis-planes" element={
          <RutaProtegida><MisPlanes /></RutaProtegida>
        } />
        <Route path="/plan/nuevo" element={
          <RutaProtegida><FormularioPlan /></RutaProtegida>
        } />
        <Route path="/plan/:id" element={
          <RutaProtegida><DetallePlan /></RutaProtegida>
        } />
        <Route path="/plan/:id/editar" element={
          <RutaProtegida><FormularioPlan /></RutaProtegida>
        } />
        {/* alias para /historial, algunos enlaces antiguos pueden usarlo */}
        <Route path="/historial" element={<Navigate to="/mis-planes" replace />} />
        <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
