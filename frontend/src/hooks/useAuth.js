import { useState, useEffect } from "react";

const CLAVE_TOKEN = "planfinde_token";
const CLAVE_USUARIO = "planfinde_usuario";

const useAuth = () => {
  const [token, setToken] = useState(() => localStorage.getItem(CLAVE_TOKEN));
  const [usuario, setUsuario] = useState(() => {
    const datos = localStorage.getItem(CLAVE_USUARIO);
    return datos ? JSON.parse(datos) : null;
  });

  // Escuchar cambios de sesión desde otras instancias del hook
  useEffect(() => {
    const handleStorage = () => {
      setToken(localStorage.getItem(CLAVE_TOKEN));
      const datos = localStorage.getItem(CLAVE_USUARIO);
      setUsuario(datos ? JSON.parse(datos) : null);
    };

    window.addEventListener("storage-auth", handleStorage);
    return () => window.removeEventListener("storage-auth", handleStorage);
  }, []);

  const iniciarSesion = (nuevoToken, datosUsuario) => {
    localStorage.setItem(CLAVE_TOKEN, nuevoToken);
    localStorage.setItem(CLAVE_USUARIO, JSON.stringify(datosUsuario));
    setToken(nuevoToken);
    setUsuario(datosUsuario);
    window.dispatchEvent(new Event("storage-auth"));
  };

  const cerrarSesion = () => {
    localStorage.removeItem(CLAVE_TOKEN);
    localStorage.removeItem(CLAVE_USUARIO);
    setToken(null);
    setUsuario(null);
    window.dispatchEvent(new Event("storage-auth"));
  };

  const estaAutenticado = Boolean(token);

  return { token, usuario, estaAutenticado, iniciarSesion, cerrarSesion };
};

export default useAuth;