import "dotenv/config";
import { initializeApp, deleteApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const requiredEnv = [
  "FIREBASE_API_KEY",
  "FIREBASE_AUTH_DOMAIN",
  "FIREBASE_PROJECT_ID",
  "FIREBASE_STORAGE_BUCKET",
  "FIREBASE_MESSAGING_SENDER_ID",
  "FIREBASE_APP_ID"
];

for (const key of requiredEnv) {
  if (!process.env[key]) {
    throw new Error(`Falta ${key} en .env`);
  }
}

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
  ...(process.env.FIREBASE_MEASUREMENT_ID && {
    measurementId: process.env.FIREBASE_MEASUREMENT_ID
  })
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Función para guardar el producto
export const agregarProducto = async (producto) => {
  try {
    const docRef = await addDoc(collection(db, "productos"), {
      codigo: producto.codigo,
      nombre: producto.nombre,
      precio: producto.precio,
      proveedor: producto.proveedor,
      unidades: producto.unidades
    });
    console.log("Producto guardado con ID: ", docRef.id);
  } catch (e) {
    console.error("Error al agregar documento: ", e);
  }
};

const parseArgs = () => {
  const args = process.argv.slice(2);
  const parsed = {};

  for (const arg of args) {
    const [key, value] = arg.split("=");
    if (!key || value === undefined) continue;
    parsed[key.replace(/^--/, "")] = value;
  }

  return parsed;
};

const ejecutarPruebaIntegracion = async () => {
  const args = parseArgs();
  const producto = {
    codigo: args.codigo || "P-001",
    nombre: args.nombre || "Producto de prueba",
    precio: Number(args.precio ?? 100),
    proveedor: args.proveedor || "Proveedor demo",
    unidades: Number(args.unidades ?? 10)
  };

  console.log("Enviando producto a Firestore:", producto);
  try {
    await agregarProducto(producto);
  } finally {
    await deleteApp(app);
  }
};

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  ejecutarPruebaIntegracion().catch((error) => {
    console.error("Fallo en la prueba de integración:", error);
    process.exitCode = 1;
  });
}