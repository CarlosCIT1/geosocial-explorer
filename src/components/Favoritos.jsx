// src/components/Favoritos.jsx
import React from "react";

function Favoritos({ favoritos, alSeleccionarLugar }) {
  return (
    <div className="card">
      <h3>⭐ Mis Lugares Favoritos</h3>
      
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "10px" }}>
        {favoritos.length === 0 ? (
          <p style={{ fontStyle: "italic", color: "#95a5a6" }}>No hay lugares guardados en la nube.</p>
        ) : (
          favoritos.map((lugar) => (
            <div 
              key={lugar.id} 
              style={{ 
                padding: "12px", 
                backgroundColor: "#f8f9fa", 
                borderRadius: "8px",
                borderLeft: "4px solid #e74c3c",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
              }}
            >
              <div style={{ flex: 1, marginRight: "10px" }}>
                <strong style={{ color: "#2c3e50", display: "block" }}>{lugar.nombre}</strong>
                <span style={{ fontSize: "0.85rem", color: "#7f8c8d", display: "block", marginTop: "2px", lineHeight: "1.2" }}>
                  📍 {lugar.direccion || "Dirección no disponible"}
                </span>
              </div>
              
              <button 
                onClick={() => alSeleccionarLugar([lugar.lat, lugar.lon])}
                style={{ 
                  backgroundColor: "#3498db", 
                  color: "white", 
                  border: "none", 
                  padding: "6px 12px", 
                  borderRadius: "4px", 
                  cursor: "pointer",
                  fontSize: "0.85rem",
                  width: "auto",
                  marginLeft: "0"
                }}
              >
                🗺️ Ver
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Favoritos;