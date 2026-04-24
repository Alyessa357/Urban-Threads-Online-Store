// Import the functions you need from the SDKs you need

// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// TODO: Add SDKs for Firebase products that you want to use

// https://firebase.google.com/docs/web/setup#available-libraries


// Your web app's Firebase configuration

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAf7cIGa-69BFHlhD0tqRZYOsLDSVK06fY",
  authDomain: "urban-threads-store-99494.firebaseapp.com",
  projectId: "urban-threads-store-99494",
  storageBucket: "urban-threads-store-99494.firebasestorage.app",
  messagingSenderId: "867263680083",
  appId: "1:867263680083:web:fb68c9a3ae95d5d04980a6",
  measurementId: "G-2PY7J2K6MH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
const auth = getAuth(app);
const db = getFirestore(app);

// Export services so other files can use them
export { auth, db };
