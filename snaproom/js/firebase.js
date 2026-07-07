import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyD4P7olvn_S8QIpBNn1YW1e7SSrTL9ICvE",
  authDomain: "snaproom-99d0f.firebaseapp.com",
  projectId: "snaproom-99d0f",
  storageBucket: "snaproom-99d0f.firebasestorage.app",
  messagingSenderId: "915513860231",
  appId: "1:915513860231:web:d7dfc9db4933bdbdd71822"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

const storage = getStorage(app);

export { auth, db, storage };