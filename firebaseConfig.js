import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import {
  initializeAuth,
  getReactNativePersistence
} from 'firebase/auth';

import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyDr_njOebhwKvQrVC1QjUZ22UmLCCq2s_w",
  authDomain: "doable-7ce24.firebaseapp.com",
  projectId: "doable-7ce24",
  storageBucket: "doable-7ce24.firebasestorage.app",
  messagingSenderId: "297609194282",
  appId: "1:297609194282:web:a4481bbc7b9712fcad8c53"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore database
export const db = getFirestore(app);

// Initialize Authentication
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});