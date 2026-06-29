// src/App.js
import React, { useState, useEffect } from "react";
import Mapa from "./components/Mapa";
import Clima from "./components/Clima";
import TelegramFeed from "./components/TelegramFeed";
import Favoritos from "./components/Favoritos";

// Traemos los métodos interactivos con Firestore
import { guardarLugarEnFirebase, escucharFavoritos } from "./services/firebase";

function App() {
  const [lat, setLat] = useState(null);
  const [lon, setLon] = useState(null);
  const [favoritos, setFavoritos] = useState([]);

  // Escuchar la base de datos de Firebase de forma activa en tiempo real
  useEffect(() => {
    const desubscribir = escucharFavoritos((lugaresDesdeFirebase) => {
      setFavoritos(lugaresDesdeFirebase);
    });

    // Se desconecta de la base de datos si el componente se desmonta para ahorrar red
    return () => desubscribir();
  }, []);

  const guardarFavorito = async (lugar) => {
    await guardarLugarEnFirebase(lugar);
  };

  // Cuando le das clic al botón "Ver" de un favorito, actualiza las coordenadas globales
  const manejarSeleccionarLugar = (coordenadas) => {
    setLat(coordenadas[0]);
    setLon(coordenadas[1]);
  };

  return (
    <div className="container" style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>GeoSocial Explorer</h1>
      
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "20px" }}>
        {/* Lado Izquierdo: El Mapa */}
        <div>
          <Mapa
            lat={lat}
            lon={lon}
            setLat={setLat}
            setLon={setLon}
            guardarFavorito={guardarFavorito}
          />
        </div>

        {/* Lado Derecho: Los Widgets informativos */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <Clima lat={lat} lon={lon} />
          
          <TelegramFeed />
          
          <Favoritos 
            favoritos={favoritos} 
            alSeleccionarLugar={manejarSeleccionarLugar} 
          />
        </div>
      </div>
    </div>
  );
}

export default App;