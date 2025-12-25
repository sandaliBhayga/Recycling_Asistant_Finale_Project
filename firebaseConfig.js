
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';



const firebaseConfig = {
  apiKey: "AIzaSyDweLg9-92CbOYMKtMvOFodaqUI1GgvSHs",
  authDomain: "recycling-assistant-app.firebaseapp.com",
  projectId: "recycling-assistant-app",
  storageBucket: "recycling-assistant-app.firebasestorage.app",
  messagingSenderId: "662514872644",
  appId: "1:662514872644:web:dfa915f563c5f2173b6711",
  measurementId: "G-JLLXV52MLD"
};
  

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };



