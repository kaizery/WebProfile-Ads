import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDQnBcHBzp37f77ieZNLbg8yxuI_BfwR30",
  authDomain: "webprofil-ads.firebaseapp.com",
  projectId: "webprofil-ads",
  storageBucket: "webprofil-ads.firebasestorage.app",
  messagingSenderId: "696482825253",
  appId: "1:696482825253:web:f7d1aca78efe73c3256bcc",
  measurementId: "G-ZWW0TSDG9T"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Cloud Storage and get a reference to the service
export const storage = getStorage(app);
