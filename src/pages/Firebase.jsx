// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD7LsgU0Tk56Ay25aHc0VYHO0vp06GUF44",
  authDomain: "auth-0820.firebaseapp.com",
  projectId: "auth-0820",
  storageBucket: "auth-0820.firebasestorage.app",
  messagingSenderId: "896809915884",
  appId: "1:896809915884:web:9414c5f9eab6a1a07c5cc9",
  measurementId: "G-YV2G8DVXTD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;