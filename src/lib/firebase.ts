
'use client';

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  projectId: 'studio-4108944190-2fe3e',
  appId: '1:177962891173:web:27c58b4e3b39e7756fda4c',
  apiKey: 'AIzaSyBD7E88xfawLeflq7WkGzoVv8W-83hk4jE',
  authDomain: 'studio-4108944190-2fe3e.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '177962891173',
  storageBucket: 'studio-4108944190-2fe3e.appspot.com',
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
