/**
 * =====================================================
 * FIREBASE ADMIN SDK — config/firebase.js
 * =====================================================
 * Initializes Firebase Admin SDK for server-side
 * token verification (used in auth middleware).
 * =====================================================
 */

const admin = require('firebase-admin');

// Initialize Firebase Admin with service account credentials from .env
// The private key comes as a string with escaped newlines — we replace them
admin.initializeApp({
  credential: admin.credential.cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  }),
});

module.exports = admin;
