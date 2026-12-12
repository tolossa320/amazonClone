// Import the functions you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your config
const firebaseConfig = {
  apiKey: "AIzaSyBAdjtAEwfUUbySqpRuBOe8DZ_P1AQsuCY",
  authDomain: "clone-b0634.firebaseapp.com",
  projectId: "clone-b0634",
  storageBucket: "clone-b0634.firebasestorage.app",
  messagingSenderId: "787272184358",
  appId: "1:787272184358:web:931625829a54fe51236ce7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Correct exports
export const auth = getAuth(app);
export const db = getFirestore(app);

