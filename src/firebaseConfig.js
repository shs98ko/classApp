// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  getFirestore,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  where,
  doc,
  getDocs,
} from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAsxqkpmplmIqdKWNubI9lkr1p9uETdzRE",
  authDomain: "classapp-df4fa.firebaseapp.com",
  projectId: "classapp-df4fa",
  storageBucket: "classapp-df4fa.firebasestorage.app",
  messagingSenderId: "409709774359",
  appId: "1:409709774359:web:37d95d0a42294f7fb9fe52",
  measurementId: "G-FCKSPBPE0T",
};

// 앱 초기화
const app = initializeApp(firebaseConfig);

// ? React Native용 Auth 초기화 (AsyncStorage persistence)
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Firestore
const db = getFirestore(app);

// ? 필요한 것들 전부 export
export {
  app,
  auth,
  db,
  // Firestore helpers
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  where,
  doc,
  getDocs,
  // Auth helpers
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
};
