import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBYheIG_TVsNUjuZQ9NCjJvQs-FfdU6nAU",
  authDomain: "drbooking-715f6.firebaseapp.com",
  projectId: "drbooking-715f6",
  appId:  "1:618879297023:web:533eedb650bc07e6be33ca",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider, signInWithPopup };


