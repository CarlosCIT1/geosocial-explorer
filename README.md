# GeoSocial Explorer

Aplicación web interactiva desarrollada en React que funciona como un dashboard de exploración geográfica y social, integrando múltiples APIs de terceros para el mapeo de rutas, consulta climática, foros en tiempo real y persistencia en la nube.

==================================================

## Instalación completa del proyecto

==================================================

## 1. Clonar y Configurar el Proyecto

1. Clonar el repositorio en tu equipo local:
   git clone https://github.com/TU_USUARIO/geosocial-explorer.git

2. Ir a la carpeta del proyecto:
   cd geosocial-explorer

3. Instalar todas las dependencias necesarias de Node.js:
   npm install

   *(Esto instalará react, leaflet, react-leaflet, leaflet-routing-machine y firebase)*

--------------------------------------------------

## 2. Configuración de APIs y Credenciales

Antes de ejecutar la aplicación, debes configurar tus propias credenciales en el código fuente:

1. **Configuración de Firebase (Base de Datos):**
   Abrir el archivo `src/services/firebase.js` y reemplazar el objeto `firebaseConfig` con tus claves de Cloud Firestore:
   
   const firebaseConfig = {
     apiKey: "TU_API_KEY",
     authDomain: "TU_AUTH_DOMAIN",
     projectId: "TU_PROJECT_ID",
     storageBucket: "TU_STORAGE_BUCKET",
     messagingSenderId: "TU_MESSAGING_SENDER_ID",
     appId: "TU_APP_ID"
   };

2. **Configuración de Telegram (Red Social):**
   Abrir el archivo `src/components/TelegramFeed.jsx` y colocar el Token de tu Bot de Telegram:
   
   const TOKEN = "TU_TELEGRAM_TOKEN";

--------------------------------------------------

## 3. Ejecutar la Aplicación

1. Iniciar el servidor de desarrollo local:
   npm start

2. Abrir en el navegador de forma automática:
   http://localhost:3000

==================================================

## Funcionalidades

- **Geolocalización y Rutas:** Obtención de ubicación inicial e interacción cartográfica para buscar destinos y trazar rutas óptimas en el mapa (Leaflet + Nominatim).
- **Consulta Meteorológica:** Monitoreo síncrono del clima actual basado en las coordenadas seleccionadas en el mapa, interpretando códigos WMO con texto y emojis interactivos (Open-Meteo API).
- **Foro en Tiempo Real:** Feed social reactivo de recomendaciones que se actualiza mediante peticiones asíncronas cíclicas a un bot de Telegram, soportando textos y alertas multimedia.
- **Persistencia en la Nube:** Sistema de almacenamiento interactivo para guardar ubicaciones favoritas con sincronización en tiempo real y re-centrado dinámico en el mapa (Cloud Firestore).

==================================================

## Arquitectura y Tecnologías

- **Arquitectura:** Orientada a Servicios (SOA) mediante consumo descentralizado de APIs de terceros.
- **Frontend:** React (Ecosistema de Componentes y Estado Global con Hooks).
- **Manejo de Datos:** Estructuras e intercambio de flujos de información en formato JSON.
- **Base de Datos:** NoSQL basada en Documentos y Colecciones.

==================================================
