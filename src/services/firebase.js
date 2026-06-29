// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  onSnapshot, 
  query 
} from "firebase/firestore";

// Tus credenciales reales de la consola de Firebase
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_AUTH_DOMAIN",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_STORAGE_BUCKET",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar la base de datos Firestore
export const db = getFirestore(app);

/**
 * Guarda un lugar seleccionado en la colección "favoritos" de Firestore
 */
export const guardarLugarEnFirebase = async (lugar) => {
  try {
    await addDoc(collection(db, "favoritos"), {
      nombre: lugar.nombre,
      direccion: lugar.direccion || "", // Guardamos la dirección completa
      lat: lugar.lat,
      lon: lugar.lon,
      fechaGuardado: new Date().toISOString()
    });
  } catch (error) {
    console.error("Error al guardar en Firestore: ", error);
  }
};

/**
 * Escucha los favoritos guardados en Firestore en tiempo real y actualiza el estado de React
 */
export const escucharFavoritos = (callback) => {
  const q = query(collection(db, "favoritos"));
  
  return onSnapshot(q, (snapshot) => {
    const lugares = [];
    snapshot.forEach((doc) => {
      lugares.push({ id: doc.id, ...doc.data() });
    });
    callback(lugares);
  });
};