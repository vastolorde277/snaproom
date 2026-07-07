import { auth } from "./firebase.js";

import {
signInWithEmailAndPassword,
sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const password =
document.getElementById("loginPassword");

document.getElementById("toggleLoginPassword").onclick=()=>{

password.type=
password.type==="password"?"text":"password";

};

document.getElementById("loginForm").addEventListener("submit",async(e)=>{

e.preventDefault();

const email=document.getElementById("loginEmail").value;

const pass=password.value;

try{

const userCredential=
await signInWithEmailAndPassword(auth,email,pass);

if(!userCredential.user.emailVerified){

alert("Please verify your email first.");

await auth.signOut();

return;

}

window.location.href="dashboard.html";

}catch(error){

alert(error.message);

}

});

document.getElementById("forgotPassword").addEventListener("click", async (e) => {

    e.preventDefault();

    const email = prompt("Enter your email address:");

    if (!email) return;

    try {

        await sendPasswordResetEmail(auth, email);

        alert("✅ Password reset email sent!\n\nCheck your inbox and spam folder.");

    } catch (error) {

        alert(error.message);

    }

});