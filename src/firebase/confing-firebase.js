import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDMApxxuH2z2O7vya8_Q1LfXTzG5Wopb-4",
  authDomain: "crud-react-a78bb.firebaseapp.com",
  projectId: "crud-react-a78bb",
  storageBucket: "crud-react-a78bb.firebasestorage.app",
  messagingSenderId: "466966084078",
  appId: "1:466966084078:web:6ea4e31a8516a33097f6ff"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();
const auth = firebase.auth();
const googleAuthProvider = new firebase.auth.GoogleAuthProvider();

export {
  db,
  auth,
  googleAuthProvider
};