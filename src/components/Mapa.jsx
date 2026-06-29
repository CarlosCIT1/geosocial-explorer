// src/components/Mapa.jsx
import React, { useEffect, useState, useRef } from "react";
import L from "leaflet";
import "leaflet-routing-machine";
import DefaultIcon from "../icon";

function Mapa({ lat, lon, setLat, setLon, guardarFavorito }) {
    const [userPos, setUserPos] = useState([20.5888, -100.3899]);
    const [destino, setDestino] = useState("");
    const [currentPlaceData, setCurrentPlaceData] = useState(null);

    const mapRef = useRef(null);
    const routingControlRef = useRef(null);

    // 1. Obtener ubicación inicial del usuario
    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const coords = [pos.coords.latitude, pos.coords.longitude];
                    setUserPos(coords);
                    setLat(pos.coords.latitude);
                    setLon(pos.coords.longitude);
                },
                (error) => {
                    console.warn("Usando ubicación por defecto (Querétaro):", error.message);
                    setLat(20.5888);
                    setLon(-100.3899);
                }
            );
        }
    }, [setLat, setLon]);

    // 2. Inicializar el mapa base SOLO una vez
    useEffect(() => {
        if (!userPos || mapRef.current) return;

        const mapContainer = L.DomUtil.get("map");
        if (mapContainer != null) {
            mapContainer._leaflet_id = null;
        }

        const instance = L.map("map").setView(userPos, 13);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "&copy; OpenStreetMap contributors",
        }).addTo(instance);

        L.marker(userPos, { icon: DefaultIcon }).bindPopup("Tu ubicación").addTo(instance);

        mapRef.current = instance;

        setTimeout(() => {
            instance.invalidateSize();
        }, 250);

        return () => {
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
    }, [userPos]);

    // 3. EFECTO EXTRA: Mover el mapa si las coordenadas cambian desde App.js (Botón "Ver" de Favoritos)
    useEffect(() => {
        if (mapRef.current && lat && lon) {
            mapRef.current.setView([lat, lon], 14);
        }
    }, [lat, lon]);

    // 4. Buscar destino y trazar ruta
    const buscarYTrasarRuta = async () => {
        if (destino.trim() === "") return;

        try {
            const res = await fetch(
                `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(destino)}&format=json&limit=1`,
                { headers: { "User-Agent": "GeoSocialExplorer/1.0" } }
            );
            const data = await res.json();

            if (data.length === 0) {
                alert("No se encontró el destino.");
                return;
            }

            const coords = [parseFloat(data[0].lat), parseFloat(data[0].lon)];

            setLat(coords[0]);
            setLon(coords[1]);

            // Guardamos tanto el nombre corto como la dirección larga para Firebase
            // Registro del destino en memoria para su posterior exportación a la base de datos
            setCurrentPlaceData({
                nombre: data[0].display_name.split(",")[0], // Extrae el nombre descriptivo corto
                direccion: data[0].display_name,            // Almacena la cadena de ubicación completa
                lat: coords[0],
                lon: coords[1]
            });

            if (routingControlRef.current && mapRef.current) {
                mapRef.current.removeControl(routingControlRef.current);
            }

            // Creamos el control de ruta
            const routingControl = L.Routing.control({
                waypoints: [
                    L.latLng(userPos[0], userPos[1]),
                    L.latLng(coords[0], coords[1]),
                ],
                lineOptions: {
                    styles: [{ color: "#2ecc71", weight: 5 }],
                },
                language: "es",
                createMarker: (i, wp) =>
                    L.marker(wp.latLng, { icon: DefaultIcon }).bindPopup(
                        i === 0 ? "Tu ubicación" : data[0].display_name.split(",")[0]
                    ),
            }).addTo(mapRef.current);

            // Truco para borrar el cuadro blanco de instrucciones molesto del DOM
            const contenedorInstrucciones = routingControl.getContainer();
            if (contenedorInstrucciones) {
                contenedorInstrucciones.remove();
            }

            routingControlRef.current = routingControl;

        } catch (error) {
            console.error("Error al trazar la ruta:", error);
        }
    };

    // 5. Manejar el guardado en Firebase
    const manejarGuardarFavorito = () => {
        if (!currentPlaceData) {
            alert("Primero busca un destino para poder guardarlo.");
            return;
        }

        guardarFavorito(currentPlaceData);
        alert(`¡${currentPlaceData.nombre} añadido a favoritos en la nube!`);
    };

    return (
        <div>
            <h2>Ubicación y Rutas</h2>

            <div style={{ marginBottom: "15px", display: "flex", gap: "10px" }}>
                <input
                    value={destino}
                    onChange={(e) => setDestino(e.target.value)}
                    placeholder="Ej. Querétaro, México"
                    style={{ width: "50%" }}
                />
                <button onClick={buscarYTrasarRuta} style={{ width: "23%", marginLeft: "0" }}>
                    Buscar Ruta
                </button>
                <button
                    onClick={manejarGuardarFavorito}
                    style={{ width: "23%", marginLeft: "0", backgroundColor: "#e74c3c" }}
                >
                    ⭐ Favorito
                </button>
            </div>

            <div
                id="map"
                style={{
                    height: "480px",
                    width: "100%",
                    borderRadius: "8px",
                    position: "relative",
                    zIndex: 1
                }}
            />
        </div>
    );
}

export default Mapa;