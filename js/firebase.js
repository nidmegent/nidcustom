// ========================================
// NTS OFFICIAL WEBSITE
// FIREBASE CONFIGURATION
// ========================================

import { initializeApp } from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
    getAuth
} from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    getFirestore
} from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyA20FgMkmFKjxXb3LVhX3atdAti1HgVi0",
    authDomain: "nts-official-9f77b.firebaseapp.com",
    projectId: "nts-official-9f77b",
    storageBucket: "nts-official-9f77b.firebasestorage.app",
    messagingSenderId: "682987773793",
    appId: "1:682987773793:web:3b96d635605320094baf20"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
const auth = getAuth(app);
const db = getFirestore(app);

// Export
export {
    app,
    auth,
    db
};

console.log("NTS Firebase Connected!");
