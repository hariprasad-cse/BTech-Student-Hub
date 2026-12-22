
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyC9qw42JIjHij74W5RU9gJiRik2wpzrdpk",
    authDomain: "btech-student-hub-d9927.firebaseapp.com",
    projectId: "btech-student-hub-d9927",
    storageBucket: "btech-student-hub-d9927.firebasestorage.app",
    messagingSenderId: "773166490897",
    appId: "1:773166490897:web:70763a091e09c87b2818b0",
    measurementId: "G-EFPPEBJ3T1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
