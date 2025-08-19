// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDgmXGmC6jDdM5b6OaOz0hDQhYJEPEe84o",
  authDomain: "parfumerieelegance-489d9.firebaseapp.com",
  projectId: "parfumerieelegance-489d9",
  storageBucket: "parfumerieelegance-489d9.firebasestorage.app",
  messagingSenderId: "280921770421",
  appId: "1:280921770421:web:bc437fd3ffac33dc8f71fc",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export const auth = getAuth(app);
export default db;
