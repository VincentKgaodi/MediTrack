import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBTaLT3KHjqBHI_4iGNuTHixspypSSzltE",
  authDomain: "meditrack-880d2.firebaseapp.com",
  projectId: "meditrack-880d2",
  storageBucket: "meditrack-880d2.firebasestorage.app",
  messagingSenderId: "446667766999",
  appId: "1:446667766999:web:b055dd7f14afbd27610492",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);