import { auth } from "./firebase";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  signInAnonymously
} from "firebase/auth";

export function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export function logout() {
  return signOut(auth);
}

export function loginAnonymous() {
  return signInAnonymously(auth);
}

export function subscribeAuth(callback) {
  return onAuthStateChanged(auth, callback);
}
