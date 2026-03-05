import { useState } from "react";

const useLocalStorage = (clave, valorInicial) => {
  const [valor, setValor] = useState(() => {
    try {
      const item = localStorage.getItem(clave);
      return item ? JSON.parse(item) : valorInicial;
    } catch (error) {
      console.error("Error al leer localStorage:", error);
      return valorInicial;
    }
  });

  const guardar = (nuevoValor) => {
    try {
      const valorAGuardar =
        typeof nuevoValor === "function" ? nuevoValor(valor) : nuevoValor;
      setValor(valorAGuardar);
      localStorage.setItem(clave, JSON.stringify(valorAGuardar));
    } catch (error) {
      console.error("Error al guardar en localStorage:", error);
    }
  };

  const eliminar = () => {
    try {
      localStorage.removeItem(clave);
      setValor(valorInicial);
    } catch (error) {
      console.error("Error al eliminar de localStorage:", error);
    }
  };

  return [valor, guardar, eliminar];
};

export default useLocalStorage;
