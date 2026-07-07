import { auth, db } from "./firebase.js";

import {

collection,
addDoc,
serverTimestamp

} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const createPassword =
document.getElementById("roomPassword");

document.getElementById("toggleCreatePassword").onclick = () => {

createPassword.type =
createPassword.type === "password"
? "text"
: "password";

};

function generateRoomCode(){

const chars="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

let code="";

for(let i=0;i<6;i++){

code+=chars[Math.floor(Math.random()*chars.length)];

}

return code;

}

document.getElementById("createRoomForm").addEventListener("submit",async(e)=>{

e.preventDefault();

try{

const room={

roomName:document.getElementById("roomName").value,

category:document.getElementById("category").value,

password:document.getElementById("roomPassword").value,

description:document.getElementById("description").value,

privacy:document.getElementById("privacy").value,

roomCode:generateRoomCode(),

owner:auth.currentUser.email,

members:[auth.currentUser.email],

photos:0,

videos:0,

createdAt:serverTimestamp()

};

await addDoc(collection(db,"rooms"),room);

alert("🎉 Room Created Successfully!");

window.location.href="dashboard.html";

}catch(error){

alert(error.message);

}

});