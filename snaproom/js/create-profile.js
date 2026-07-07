import { auth, db } from "./firebase.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

onAuthStateChanged(auth, async (user) => {

  if (!user) {
    alert("Please log in first.");
    return;
  }

  const userRef = doc(db, "users", user.uid);

  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    alert("Your profile already exists.");
    return;
  }

  await setDoc(userRef, {
    fullName: "Vasto",
    nickname: "Vasto",
    email: user.email,
    photo: "",
    joined: serverTimestamp()
  });

  alert("✅ Profile created successfully!");

});