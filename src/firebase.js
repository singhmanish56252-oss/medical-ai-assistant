// ============================================================
//  🔥 FIREBASE CONFIG - Apna Firebase project ki details yahan daalo
//  Steps:
//  1. https://console.firebase.google.com pe jaao
//  2. New Project banao ya existing select karo
//  3. Project Settings > General > Your apps > Web app add karo
//  4. Neeche diye firebaseConfig ko apne config se replace karo
//  5. Authentication > Sign-in method mein 
//     → Email/Password ENABLE karo
//     → Google ENABLE karo
// ============================================================

import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export const isFirebaseConfigured = 
  firebaseConfig.apiKey && 
  firebaseConfig.apiKey !== "YOUR_API_KEY" && 
  firebaseConfig.apiKey.trim() !== "" &&
  !firebaseConfig.apiKey.startsWith("YOUR_");

// Google provider settings - real Google account popup ke liye
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

export default app;
