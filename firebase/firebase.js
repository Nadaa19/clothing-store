
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage"; 

const firebaseConfig = {
  apiKey: "AIzaSyB2IvXxWnigH4QiJeXvKyGfE2qJ4Z_LueE",
  authDomain: "store-2ac04.firebaseapp.com",
  projectId: "store-2ac04",
  storageBucket: "store-2ac04.firebasestorage.app",
  messagingSenderId: "1013180578303",
  appId: "1:1013180578303:web:b8f46276e6f3ff9cdc4fca",
  measurementId: "G-919F15K5S3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);   // Authentication
export const db = getFirestore(app); // Firestore database
export const storage = getStorage(app); // Firebase Storage
