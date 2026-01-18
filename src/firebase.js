import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Replace the following with your app's Firebase project configuration
// You can find this in the Firebase Console -> Project Settings -> General -> Your Apps -> SDK Setup and Configuration
const firebaseConfig = {
    apiKey: "AIzaSyDADdkSOoYTvFH1btPxGboGRvbf1f8KQ7s",
    authDomain: "claivax-13356.firebaseapp.com",
    projectId: "claivax-13356",
    storageBucket: "claivax-13356.firebasestorage.app",
    messagingSenderId: "351885710737",
    appId: "1:351885710737:web:4c7fa6f494a5660aae7630",
    measurementId: "G-RMJXZP1HT3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);
