import { initializeApp } from "firebase/app";
import type { FirebaseApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import type { Analytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyDvdFzuKKrVFNqrw5xr7JYdmwYiCgCC4NQ",
  authDomain: "netflixgpt-b4af1.firebaseapp.com",
  projectId: "netflixgpt-b4af1",
  storageBucket: "netflixgpt-b4af1.firebasestorage.app",
  messagingSenderId: "816792004583",
  appId: "1:816792004583:web:41d288f75cb59e568f7f42",
  measurementId: "G-7T6S1X8D27",
};

const app: FirebaseApp = initializeApp(firebaseConfig);

let analytics: Analytics | null = null;

if (typeof window !== "undefined") {
  isSupported().then((yes) => {
    if (yes) {
      analytics = getAnalytics(app);
    }
  });
}
const auth = getAuth(app);

export { app, analytics,auth };
