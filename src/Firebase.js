
// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// // import { getAnalytics } from "firebase/analytics";
// import { EmailAuthProvider, getAuth } from "firebase/auth";
// import { addDoc, getFirestore } from "firebase/firestore";
// import 'firebase/compat/auth';
// import 'firebase/compat/firestore';
// const firebaseConfig = {
//   apiKey: "AIzaSyCBtFPCyDPtnDnBWnuOt1RLIKJh1xCuocg",
//   authDomain: "netflix-clone-67f44.firebaseapp.com",
//   projectId: "netflix-clone-67f44",
//   storageBucket: "netflix-clone-67f44.firebasestorage.app",
//   messagingSenderId: "610028634014",
//   appId: "1:610028634014:web:38ba142180829fd000208f",
//   measurementId: "G-CK38KN25QZ"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// // const analytics = getAnalytics(app);
// const auth= getAuth(app);
// const db= getFirestore(app);

// const signup = async (name, email, password) => {
//       try {
//              const res = await auth.createUserWithEmailAndPassword(auth, email, password);
//              const user = res.user;
//              await addDoc(db, 'users', {
//                 uid: user.uid,
//                 name,
//                 authProvider: "local",
//                 email
//              });
//       } catch (error) {
//             console.error("Error signing up:", error);
//             alert(error.message);
//       }
 

// }

// const login = async (email, password) => {
//       try {
//             await auth.signInWithEmailAndPassword(auth, email, password);           
//       } catch (error) {
//             console.error("Error logging in:", error);
//             alert(error.message);
//       }
// }

import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCBtFPCyDPtnDnBWnuOt1RLIKJh1xCuocg",
  authDomain: "netflix-clone-67f44.firebaseapp.com",
  projectId: "netflix-clone-67f44",
  storageBucket: "netflix-clone-67f44.firebasestorage.app",
  messagingSenderId: "610028634014",
  appId: "1:610028634014:web:38ba142180829fd000208f",
  measurementId: "G-CK38KN25QZ",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Services
const auth = getAuth(app);
const db = getFirestore(app);

// SIGN UP
const signup = async (name, email, password) => {
  const res = await createUserWithEmailAndPassword(auth, email, password);
  const user = res.user;

  await addDoc(collection(db, "users"), {
    uid: user.uid,
    name,
    authProvider: "local",
    email,
  });

  return user;
};

// LOGIN
const login = async (email, password) => {
  const res = await signInWithEmailAndPassword(auth, email, password);
  return res.user;
};

// LOGOUT
const logout = async () => {
  await signOut(auth);
};

// ✅ EXPORT ONCE
export { auth, db, signup, login, logout };
