// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, onAuthStateChanged } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAbPatHz00rmjniOsRml9uGitnFUCmoiJQ",
  authDomain: "netflixgpt-7bc38.firebaseapp.com",
  projectId: "netflixgpt-7bc38",
  storageBucket: "netflixgpt-7bc38.firebasestorage.app",
  messagingSenderId: "617363984084",
  appId: "1:617363984084:web:3ecb5a4b4869f136cb7541",
  measurementId: "G-ZD022XTB06",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
