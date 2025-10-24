import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
const firebaseConfig = {
  apiKey: "AIzaSyBdkcOJkBHqEmYdeLkPv9H8XAJGtWMBrfQ",
  authDomain: "studytask-d970d.firebaseapp.com",
  projectId: "studytask-d970d",
  storageBucket: "studytask-d970d.firebasestorage.app",
  messagingSenderId: "391932613451",
  appId: "1:391932613451:web:39fcf6a4ba3d04374a4ece"
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
export { db, auth };