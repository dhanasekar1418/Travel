// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; // ✅ Added for Auth

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDhdB4zgV2TdPYFrQFtLFQkcozhnSCk-FY",
  authDomain: "tavel-6b0f7.firebaseapp.com",
  projectId: "tavel-6b0f7",
  storageBucket: "tavel-6b0f7.appspot.com", // ✅ Fixed this line
  messagingSenderId: "1024285806970",
  appId: "1:1024285806970:web:8043c21d37d7d53f0ec6c3",
  measurementId: "G-QJTSW0X0X1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app); // ✅ Firebase Auth initialized
