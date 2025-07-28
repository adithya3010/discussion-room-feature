// @ts-ignore
// This file is intentionally JS for Firebase config compatibility with CRA and Vite
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBXOHJUelM03rvgxHFgGRyFYScQDhFssn4",
  authDomain: "nirvaha-a5461.firebaseapp.com",
  projectId: "nirvaha-a5461",
  storageBucket: "nirvaha-a5461.firebasestorage.app",
  messagingSenderId: "31397204864",
  appId: "1:31397204864:web:7842113f100b2a206da765",
  measurementId: "G-8772BET6T7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app); 