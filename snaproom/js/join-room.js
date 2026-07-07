import { auth, db } from "./firebase.js";

import {
collection,
query,
where,
getDocs,
updateDoc,
doc,
arrayUnion
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const roomPassword =
document.getElementById("roomPassword");

document.getElementById("toggleRoomPassword").onclick = () => {

roomPassword.type =
roomPassword.type === "password"
? "text"
: "password";

};

document.getElementById("joinRoomForm").addEventListener("submit", async (e)=>{

e.preventDefault();

const roomCode=document.getElementById("roomCode").value.trim().toUpperCase();

const password=document.getElementById("roomPassword").value;

try{

const q=query(
collection(db,"rooms"),
where("roomCode","==",roomCode)
);

const snapshot=await getDocs(q);

if(snapshot.empty){

alert("Room not found.");

return;

}

const roomDoc=snapshot.docs[0];

const room=roomDoc.data();

if(room.password!==password){

alert("Incorrect room password.");

return;

}

await updateDoc(doc(db,"rooms",roomDoc.id),{

members:arrayUnion(auth.currentUser.email)

});

alert("🎉 You joined the room successfully!");

window.location.href="dashboard.html";

}catch(error){

alert(error.message);

}

});