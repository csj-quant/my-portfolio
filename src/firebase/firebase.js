import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// your config
const firebaseConfig = {
  apiKey: "AIzaSyDLlTnhqJC5Kv4-BHnHteGA1Q9POiXJeN4",
  authDomain: "my-portfolio-8336c.firebaseapp.com",
  projectId: "my-portfolio-8336c",
  storageBucket: "my-portfolio-8336c.firebasestorage.app",
  messagingSenderId: "878564578074",
  appId: "1:878564578074:web:3a4efcf33ae66580bdd2a3",
  measurementId: "G-82119H8N0J"
};

// init
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
