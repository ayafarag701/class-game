import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, doc, getDoc, setDoc, deleteDoc, collection, onSnapshot, runTransaction, writeBatch, query, where }
  from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const app = initializeApp({
  apiKey: "AIzaSyCi9pbVB69eyvDQ0pn80yPI_qHSmSUIB7s",
  authDomain: "class-game-ff259.firebaseapp.com",
  projectId: "class-game-ff259",
  storageBucket: "class-game-ff259.firebasestorage.app",
  messagingSenderId: "716832770315",
  appId: "1:716832770315:web:0d65ab62f273bc972e7a0e"
});

export const db = getFirestore(app);
export const COL = "classes"; // every document lives in this one collection
export { doc, getDoc, setDoc, deleteDoc, collection, onSnapshot, runTransaction, writeBatch, query, where };
