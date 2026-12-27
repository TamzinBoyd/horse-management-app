
import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  type Firestore
} from 'firebase/firestore';
import {
  getAuth,
  GoogleAuthProvider,
  type Auth
} from 'firebase/auth';

// Firebase configuration
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(
  config.apiKey && config.projectId
);

const app = isFirebaseConfigured
  ? (getApps().length ? getApp() : initializeApp(config))
  : null;

// Firestore
export const db: Firestore | null = app
  ? getFirestore(app)
  : null;

// Firebase Authentication
export const auth: Auth | null = app
  ? getAuth(app)
  : null;

// Google sign-in provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});
