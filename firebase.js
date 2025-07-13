// firebase.js
import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Tu configuración de Firebase:
const firebaseConfig = {
  apiKey: "AIzaSyBCKC_Idm7KRsJoiotljCFkBBSONaPj70Y",
  authDomain: "emprendimiento-6semestre.firebaseapp.com",
  projectId: "emprendimiento-6semestre",
  storageBucket: "emprendimiento-6semestre.appspot.com",
  messagingSenderId: "624956401882",
  appId: "1:624956401882:android:b818c76cf7d00736191de3",
};

// Inicializa la app:
const app = initializeApp(firebaseConfig);

// Inicializa Auth con persistencia AsyncStorage (MUY IMPORTANTE EN RN)
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

// Inicializa Firestore:
const db = getFirestore(app);

export { app, auth, db };
