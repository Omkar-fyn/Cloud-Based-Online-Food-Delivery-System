/**
 * =====================================================
 * FIREBASE CLIENT CONFIG — src/config/firebase.js
 * =====================================================
 * Initializes Firebase on the frontend for Authentication.
 * Uses environment variables for security.
 * 
 * HOW TO GET THESE VALUES:
 * 1. Go to Firebase Console → Your Project
 * 2. Click the gear icon → Project Settings
 * 3. Scroll to "Your apps" → Click "Web" icon (</>)
 * 4. Register your app and copy the config values
 * =====================================================
 */

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Firebase config — values come from your .env file
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth — used for login/signup
export const auth = getAuth(app);

export default app;
