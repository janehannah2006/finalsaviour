import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAOPLNcOdSex-p36wfO7H00X4HqEoJaUMQ",
  authDomain: "saviour-otp.firebaseapp.com",
  projectId: "saviour-otp",
  storageBucket: "saviour-otp.appspot.com",
  messagingSenderId: "636848016378",
  appId: "1:636848016378:web:88f8838ad324dd227d3243",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
