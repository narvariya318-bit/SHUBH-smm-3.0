// Firebase configuration and initialization using CDN SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Aapka bilkul naya Firebase Project (shubh-smm-new) config (Fallback)
const firebaseConfig = {
  apiKey: "AIzaSyBJaFdwTMzmrcV3oSJc35moeAHtLkKmMmY",
  authDomain: "shubh-smm-new.firebaseapp.com",
  projectId: "shubh-smm-new",
  storageBucket: "shubh-smm-new.firebasestorage.app",
  messagingSenderId: "210338313060",
  appId: "1:514238514443:web:9c0e940b60ae1376fd0e0e" // Keep your correct web app ID format
};

let auth = null;
let db = null;
let isInitialized = false;

export async function initFirebase() {
  if (isInitialized) return { auth, db };

  try {
    let config = { ...firebaseConfig };
    
    try {
      const response = await fetch('/firebase-applet-config.json');
      if (response.ok) {
        const appletConfig = await response.json();
        if (appletConfig && appletConfig.apiKey) {
          config = {
            apiKey: appletConfig.apiKey,
            authDomain: appletConfig.authDomain,
            projectId: appletConfig.projectId,
            storageBucket: appletConfig.storageBucket,
            messagingSenderId: appletConfig.messagingSenderId,
            appId: appletConfig.appId,
            firestoreDatabaseId: appletConfig.firestoreDatabaseId
          };
          console.log("Firebase CDN: loaded active workspace config from /firebase-applet-config.json");
        }
      }
    } catch (fetchError) {
      console.warn("Could not retrieve active firebase-applet-config.json, falling back to embedded config:", fetchError);
    }

    const app = initializeApp(config);
    auth = getAuth(app);
    db = getFirestore(app, config.firestoreDatabaseId || "(default)");
    
    isInitialized = true;
    console.log("Firebase CDN initialized successfully.");
    return { auth, db };
  } catch (err) {
    console.error("Firebase CDN init failed, falling back to local simulation mode:", err);
    return { auth: null, db: null };
  }
}

export { auth, db };
