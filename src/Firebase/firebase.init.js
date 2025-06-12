

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore"; // Add this import

const firebaseConfig = {
  apiKey: "AIzaSyBCH_vqarNCA7fCnJd1hhctIUZ3Qz4EdDg",
  authDomain: "lms-client-bb15a.firebaseapp.com",
  projectId: "lms-client-bb15a",
  storageBucket: "lms-client-bb15a.firebasestorage.app",
  messagingSenderId: "15598028291",
  appId: "1:15598028291:web:1b1992bdd5ff76b270f036"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app); // Add this line

export default auth;
export const storage = getStorage();
export { db }; // Add this line to enable named import
