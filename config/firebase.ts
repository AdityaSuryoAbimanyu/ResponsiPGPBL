import { FirebaseApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDmcEGxxQZynKSA7L-rovHvsufL97075Ig",
  authDomain: "reactnative-f7f12.firebaseapp.com",
  databaseURL: "https://reactnative-f7f12-default-rtdb.firebaseio.com",
  projectId: "reactnative-f7f12",
  storageBucket: "reactnative-f7f12.appspot.com",
  messagingSenderId: "1097721288009",
  appId: "1:1097721288009:web:efc4828eed8b39b704b698",
};

let app: FirebaseApp;

if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

export const auth = getAuth(app);
export const database = getDatabase(app);
export default app;
