// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCI8Y9rfXuukiTNVGcEZzlIdtsCpmEIUUo",
  authDomain: "react-auth-integration-610fb.firebaseapp.com",
  projectId: "react-auth-integration-610fb",
  storageBucket: "react-auth-integration-610fb.firebasestorage.app",
  messagingSenderId: "725632846039",
  appId: "1:725632846039:web:14acb1019cc0d3298c0892"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
