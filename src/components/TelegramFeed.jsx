// src/components/TelegramFeed.jsx
import React, { useEffect, useState } from "react";

function TelegramFeed() {
    // Ahora manejamos un arreglo para hacer el historial tipo foro
    const [mensajes, setMensajes] = useState([]);
    const [lastId, setLastId] = useState(0);

    // Tu token activo de la actividad
    const TOKEN = "TU_TELEGRAM_TOKEN";

    useEffect(() => {
        const obtenerMensajes = async () => {
            try {
                const respuesta = await fetch(
                    `https://api.telegram.org/bot${TOKEN}/getUpdates?offset=-1`
                );
                const datos = await respuesta.json();

                if (datos.ok && datos.result.length > 0) {
                    const ultimo = datos.result[0].message;

                    // Si el mensaje es nuevo y no lo hemos procesado
                    if (ultimo && ultimo.message_id !== lastId) {
                        setLastId(ultimo.message_id);

                        const nuevoUsuario = ultimo.from.first_name || "Anónimo";
                        let nuevoTexto = "";

                        // Validación de contenido seguro para multimedia
                        if (ultimo.text) {
                            nuevoTexto = ultimo.text;
                        } else if (ultimo.sticker) {
                            nuevoTexto = "Sent a sticker 📍";
                        } else if (ultimo.photo) {
                            nuevoTexto = "Sent a photo 📸";
                        } else {
                            nuevoTexto = "Interacción multimedia recibida.";
                        }

                        // Creamos la estructura del nuevo post para el foro
                        // Estructura de tipado dinámico para la construcción de posts tipo Foro
                        const nuevoPost = {
                            id: ultimo.message_id,
                            usuario: ultimo.from.first_name || "Anónimo",
                            texto: nuevoTexto, // Texto validado previamente contra nulos o multimedia seguros
                            hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                        };

                        // ACTUALIZACIÓN TIPO FORO: 
                        // Ponemos el "nuevoPost" al principio, seguido de los anteriores, y cortamos a máximo 5
                        setMensajes((prevMensajes) => {
                            const listaActualizada = [nuevoPost, ...prevMensajes];
                            return listaActualizada.slice(0, 5);
                        });
                    }
                }
            } catch (error) {
                console.error("Error consultando la API de Telegram:", error);
            }
        };

        const intervalo = setInterval(obtenerMensajes, 3000);
        return () => clearInterval(intervalo);
    }, [lastId, TOKEN]);

    return (
        <div className="card">
            <h3>💬 Foro de Recomendaciones (Tiempo Real)</h3>
            <p style={{ fontSize: "0.85rem", color: "#7f8c8d", marginBottom: "15px" }}>
                Mostrando las últimas 5 actualizaciones del grupo.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {mensajes.length === 0 ? (
                    <p style={{ fontStyle: "italic", color: "#95a5a6" }}>Esperando recomendaciones del grupo...</p>
                ) : (
                    mensajes.map((msg) => (
                        <div
                            key={msg.id}
                            style={{
                                padding: "12px",
                                backgroundColor: "#f8f9fa",
                                borderRadius: "8px",
                                borderLeft: "4px solid #3498db", // Detalle visual de foro
                                boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
                            }}
                        >
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                                <span style={{ fontSize: "0.9rem", fontWeight: "bold", color: "#2c3e50" }}>
                                    👤 {msg.usuario}
                                </span>
                                <span style={{ fontSize: "0.8rem", color: "#95a5a6" }}>
                                    🕒 {msg.hora}
                                </span>
                            </div>
                            <p style={{ margin: "0", fontSize: "1rem", color: "#34495e", fontStyle: "italic" }}>
                                "{msg.texto}"
                            </p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default TelegramFeed;