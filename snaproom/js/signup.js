import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  sendEmailVerification
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Show / Hide Password
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

document.getElementById("togglePassword").onclick = () => {
    password.type = password.type === "password" ? "text" : "password";
};

document.getElementById("toggleConfirm").onclick = () => {
    confirmPassword.type = confirmPassword.type === "password" ? "text" : "password";
};

// Password Strength
const strength = document.getElementById("strengthText");

password.addEventListener("input", () => {

    let score = 0;
    const value = password.value;

    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[a-z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[!@#$%^&*]/.test(value)) score++;

    if (score <= 2) {
        strength.textContent = "Weak";
        strength.style.color = "red";
    } else if (score <= 4) {
        strength.textContent = "Medium";
        strength.style.color = "orange";
    } else {
        strength.textContent = "Strong";
        strength.style.color = "green";
    }
});

// Create Account
document.getElementById("signupForm").addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value;
    const pass = password.value;
    const confirm = confirmPassword.value;

    if (pass !== confirm) {
        alert("Passwords do not match.");
        return;
    }

    try {

        const userCredential =
            await createUserWithEmailAndPassword(auth, email, pass);

        await sendEmailVerification(userCredential.user);

        alert("🎉 Account created!\n\nCheck your email to verify your account.");

        window.location.href = "login.html";

    } catch (error) {

        alert(error.message);

    }

});