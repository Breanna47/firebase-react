// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA7Z_lpyJYeAT5iwTr12CMi0_svMsO_uoI",
  authDomain: "fir-d860e.firebaseapp.com",
  projectId: "fir-d860e",
  storageBucket: "fir-d860e.firebasestorage.app",
  messagingSenderId: "38082781617",
  appId: "1:38082781617:web:df5fe66b8d02849c505d90",
  measurementId: "G-2V5F0X4RGD",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth();
