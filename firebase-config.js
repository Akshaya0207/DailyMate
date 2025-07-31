// Firebase Configuration
// Replace these values with your Firebase project credentials
const firebaseConfig = {
    apiKey: "AIzaSyB2TrCLFzr3KdEAuHM0qGrQGbNuhUhV3Sg",
    authDomain: "dailymate-fe812.firebaseapp.com",
    projectId: "dailymate-fe812",
    storageBucket: "dailymate-fe812.appspot.com",
    messagingSenderId: "345732272440",
    appId: "1:345732272440:web:f1e02dfeb2277c3df9f1cd"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = firebase.auth();
const db = firebase.firestore();

// Enable offline persistence
db.enablePersistence()
    .catch((err) => {
        if (err.code == 'failed-precondition') {
            console.log('Multiple tabs open, persistence can only be enabled in one tab at a time.');
        } else if (err.code == 'unimplemented') {
            console.log('The current browser does not support persistence.');
        }
    });

console.log('Firebase initialized successfully');
