// // Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCKkQeI2LMEelUQGKaxsnFnX-pWh8zPzg8",
  authDomain: "abtechsecurityedu.firebaseapp.com",
  projectId: "abtechsecurityedu",
  storageBucket: "abtechsecurityedu.firebasestorage.app",
  messagingSenderId: "105983389030",
  appId: "1:105983389030:web:f88ce97c47ee1b6eabaca7"
};
// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize services
const auth = firebase.auth();
const db = firebase.firestore();
