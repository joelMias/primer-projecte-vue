// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBVg2B44yKWPMHheYq4heQXN1OiGkS51No",
  authDomain: "primer-projecte-vue.firebaseapp.com",
  projectId: "primer-projecte-vue",
  storageBucket: "primer-projecte-vue.firebasestorage.app",
  messagingSenderId: "346808601709",
  appId: "1:346808601709:web:f756f856641a588d8f8364"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Exportar Firestore
export const db = getFirestore(app);
export const auth = getAuth(app);