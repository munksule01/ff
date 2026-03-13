// Firebase configuration for SmartTrash
import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { getStorage, connectStorageEmulator } from 'firebase/storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDSm9mc8Suinoj3r3WzsLWT7YEB82mpwL4",
  authDomain: "smart-trash-89cf4.firebaseapp.com",
  projectId: "smart-trash-89cf4",
  storageBucket: "smart-trash-89cf4.firebasestorage.app",
  messagingSenderId: "713544101782",
  appId: "1:713544101782:web:b4773752ca35efaafd77b7",
  measurementId: "G-9ESJZT8MTV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Connect to Firebase Emulators in development (no billing required)
// Comment out these lines when deploying to production
if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
  try {
    connectAuthEmulator(auth, 'http://localhost:9099', { disableWarnings: true });
    connectFirestoreEmulator(db, 'localhost', 8080);
    connectStorageEmulator(storage, 'localhost', 9199);
    console.log('🔧 Connected to Firebase Emulators');
  } catch (_error) {
    console.log('⚠️ Emulators not running. Using production Firebase.');
  }
}

export default app;
