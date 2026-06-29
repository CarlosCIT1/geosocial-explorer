// src/components/Clima.jsx
import React, { useEffect, useState } from "react";

// Diccionario de códigos WMO (Open-Meteo)
const interpretarcodigoClima = (code) => {
  const codigos = {
    0: { texto: "Cielo despejado", emoji: "☀️" },
    1: { texto: "Principalmente despejado", emoji: "🌤️" },
    2: { texto: "Parcialmente nublado", emoji: "⛅" },
    3: { texto: "Nublado", emoji: "☁️" },
    45: { texto: "Niebla", emoji: "🌫️" },
    48: { texto: "Niebla con escarcha", emoji: "🌫️" },
    51: { texto: "Llovizna ligera", emoji: "🌧️" },
    53: { texto: "Llovizna moderada", emoji: "🌧️" },
    55: { texto: "Llovizna densa", emoji: "🌧️" },
    61: { texto: "Lluvia débil", emoji: "🌦️" },
    63: { texto: "Lluvia moderada", emoji: "🌧️" },
    65: { texto: "Lluvia fuerte", emoji: "🌧️" },
    71: { texto: "Nieve ligera", emoji: "🌨️" },
    73: { texto: "Nieve moderada", emoji: "🌨️" },
    75: { texto: "Nieve fuerte", emoji: "🌨️" },
    80: { texto: "Chubascos ligeros", emoji: "🌦️" },
    81: { texto: "Chubascos moderados", emoji: "🌧️" },
    82: { texto: "Chubascos violentos", emoji: "⛈️" },
    95: { texto: "Tormenta eléctrica", emoji: "🌩️" },
  };

  // Retorna el texto y emoji si existe, o uno por defecto por si llega un código raro
  return codigos[code] || { texto: "Condición desconocida", emoji: "🌍" };
};

function Clima({ lat, lon }) {
  const [clima, setClima] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!lat || !lon) return;

    async function obtenerClima() {
      try {
        const respuesta = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`
        );
        const datos = await respuesta.json();
        setClima(datos.current);
      } catch (e) {
        setError("No fue posible obtener el clima.");
      }
    }

    obtenerClima();
  }, [lat, lon]);

  if (error) return <p>{error}</p>;
  if (!clima) return <p>Cargando clima...</p>;

  // Pasamos el código numérico por nuestro diccionario
  const infoClima = interpretarcodigoClima(clima.weather_code);

  return (
    <div className="card">
      <h3>Clima actual</h3>
      <p style={{ fontSize: "1.2rem" }}>
        Temperatura: <strong>{clima.temperature_2m} °C</strong>
      </p>
      <p style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        Estado: <span>{infoClima.emoji}</span> <strong>{infoClima.texto}</strong>
      </p>
    </div>
  );
}

export default Clima;