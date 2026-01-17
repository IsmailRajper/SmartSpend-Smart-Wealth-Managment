
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB1SlZWR7Lrlv6zxeCGsod7yHcwAZKp-os",
  authDomain: "smartspend-fininacial-cockpit.firebaseapp.com",
  projectId: "smartspend-fininacial-cockpit",
  storageBucket: "smartspend-fininacial-cockpit.firebasestorage.app",
  messagingSenderId: "222976313664",
  appId: "1:222976313664:web:b975659e26d526fb9e92a5"
};

// Initialize Firebase only if not already initialized (Prevents double-init during HMR)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
