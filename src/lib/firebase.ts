import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "gridiron-standings-y35v6",
  appId: "1:42723285080:web:718432b771f871a9cfd22d",
  storageBucket: "gridiron-standings-y35v6.firebasestorage.app",
  apiKey: "AIzaSyD5_GCzH3MPbWQOpc2fcZg4ClZ4pyPrFL8",
  authDomain: "gridiron-standings-y35v6.firebaseapp.com",
  messagingSenderId: "42723285080"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { db };
