import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { auth } from '../config/firebase';

/**
 * Login user menggunakan email & password.
 */
export async function login(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email.trim(), password);
}

/**
 * Register user baru menggunakan email & password.
 */
export async function register(email: string, password: string) {
  return createUserWithEmailAndPassword(auth, email.trim(), password);
}

/**
 * Logout user yang sedang login.
 */
export async function logout() {
  return signOut(auth);
}
