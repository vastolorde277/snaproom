import { auth, db } from "./firebase.js";

import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const welcome = document.getElementById("welcome");
const roomsContainer = document.getElementById("roomsContainer");

onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    // Load profile
    const profileRef = doc(db, "users", user.uid);
    const profileSnap = await getDoc(profileRef);

    if (profileSnap.exists()) {

        const profile = profileSnap.data();

        welcome.innerHTML = `
            <h2>👋 Welcome back, ${profile.nickname}</h2>
            <p><em>Share Moments. Keep Memories.</em></p>
        `;

    } else {

        welcome.innerHTML = `
            <h2>👋 Welcome back</h2>
            <p>${user.email}</p>
        `;

    }

    // Load all rooms where the user is a member
    const q = query(
        collection(db, "rooms"),
        where("members", "array-contains", user.email)
    );

    const snapshot = await getDocs(q);

    roomsContainer.innerHTML = "";

    if (snapshot.empty) {

        roomsContainer.innerHTML = "<p>You haven't joined or created any rooms yet.</p>";
        return;

    }

    snapshot.forEach((roomDoc) => {

        const room = roomDoc.data();

        roomsContainer.innerHTML += `
            <div class="roomCard"
                 onclick="window.location='room.html?id=${roomDoc.id}'">

                <h3>🏠 ${room.roomName}</h3>

                <p>📂 ${room.category}</p>

                <p>🔑 ${room.roomCode}</p>

                <p>👥 ${room.members.length} Members</p>

                <p style="color:#2563eb;font-weight:bold;">Open Room →</p>

            </div>
        `;

    });

});

document.getElementById("logout").onclick = async () => {

    await signOut(auth);

    window.location.href = "login.html";

};