import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyADhDapMXb6n0tv9Awr_0uqh5-wELrk4FU",
  authDomain: "notes-f5f97.firebaseapp.com",
  projectId: "notes-f5f97",
  storageBucket: "notes-f5f97.firebasestorage.app",
  messagingSenderId: "908306986154",
  appId: "1:908306986154:web:179635f2135f8581194cd3",
  measurementId: "G-NSK0GFJ6KP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
