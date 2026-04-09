// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAiuFcU9abGXDG9XxgjEa1t-4x8SYupoLY",
  authDomain: "cinexamotion-38883.firebaseapp.com",
  projectId: "cinexamotion-38883",
  storageBucket: "cinexamotion-38883.firebasestorage.app",
  messagingSenderId: "836249729015",
  appId: "1:836249729015:web:6f0d5a0aa15bb5cad960f2",
  measurementId: "G-T9CY5T75SD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
