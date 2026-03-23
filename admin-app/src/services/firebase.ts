import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCDVaCuY7LxCEBp1n2Lq5WJJ7AFwAUasTY",
  authDomain: "bololo-5bf76.firebaseapp.com",
  projectId: "bololo-5bf76",
  storageBucket: "bololo-5bf76.firebasestorage.app",
  messagingSenderId: "879542565701",
  appId: "1:879542565701:web:f772c59ab95941f08c5c2c",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
