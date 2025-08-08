// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDdJG1-M_I6b2qDnau_FNGuKfkgTFeEaK8",
  authDomain: "travel-pro-94089.firebaseapp.com",
  projectId: "travel-pro-94089",
  storageBucket: "travel-pro-94089.firebasestorage.app",
  messagingSenderId: "503252711895",
  appId: "1:503252711895:web:0e96b95082c7d8fa42f392"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);

export default auth