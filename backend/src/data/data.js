//se importa el dot env
import "dotenv/config";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

//import para obtener la base de datos de firestore
import { getFirestore } from 'firebase/firestore';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// configuracion de mi proyecto de firebase
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: "backend-node-564c4",
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: "714212939010",
  appId: process.env.FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

export { db };
