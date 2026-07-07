import { auth, db } from "./firebase.js";

import {
createUserWithEmailAndPassword,
sendEmailVerification
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
doc,
setDoc,
serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const form = document.getElementById("signupForm");

form.addEventListener("submit", createAccount);

async function createAccount(e){

e.preventDefault();

const fullName = document.querySelector('input[type="text"]').value;

const nickname = document.getElementById("nickname").value;

const email = document.querySelector('input[type="email"]').value;

const password = document.getElementById("password").value;

const confirmPassword = document.getElementById("confirmPassword").value;

if(password !== confirmPassword){

alert("Passwords do not match.");

return;

}

try{

const userCredential = await createUserWithEmailAndPassword(
auth,
email,
password
);

await setDoc(doc(db,"users",userCredential.user.uid),{

fullName,

nickname,

email,

joined:serverTimestamp(),

photo:""

});

await sendEmailVerification(userCredential.user);

alert("🎉 Account created successfully!");

window.location.href="login.html";

}catch(error){

alert(error.message);

}

}