import { auth, db } from "./firebase.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const fullName = document.getElementById("fullName");
const nickname = document.getElementById("nickname");
const email = document.getElementById("email");
const form = document.getElementById("profileForm");

onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    email.value = user.email;

    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {

        const profile = userSnap.data();

        fullName.value = profile.fullName || "";
        nickname.value = profile.nickname || "";

    } else {

        fullName.value = "";
        nickname.value = "";

        await setDoc(userRef, {
            fullName: "",
            nickname: "",
            email: user.email,
            photo: "",
            joined: serverTimestamp()
        });

    }

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        await setDoc(userRef, {
            fullName: fullName.value,
            nickname: nickname.value,
            email: user.email,
            photo: "",
            joined: userSnap.exists()
                ? userSnap.data().joined
                : serverTimestamp()
        });

        alert("✅ Profile updated successfully!");

    });

});