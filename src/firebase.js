import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAFnHLuJlSxSPneQVloZpjc8N5jmTH10yY",
  authDomain: "cloud-todo-78668.firebaseapp.com",
  projectId: "cloud-todo-78668",
  storageBucket: "cloud-todo-78668.firebasestorage.app",
  messagingSenderId: "5957913414",
  appId: "1:5957913414:web:1388068c3ec86dcddeb347"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);