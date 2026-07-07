// SnapRoom Phase 1 room.js template
import { auth, db, storage } from "./firebase.js";
import {
  doc, getDoc, collection, addDoc,
  serverTimestamp, query, orderBy, getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
  ref, uploadBytes, getDownloadURL
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const params=new URLSearchParams(location.search);
const roomId=params.get("id");

const roomTitle=document.getElementById("roomTitle");
const roomInfo=document.getElementById("roomInfo");
const uploadBtn=document.getElementById("uploadBtn");
const photoInput=document.getElementById("photoInput");
const uploadStatus=document.getElementById("uploadStatus");
const feed=document.getElementById("feed");

async function loadRoom(){
  const snap=await getDoc(doc(db,"rooms",roomId));
  if(!snap.exists()){
    roomTitle.textContent="Room not found";
    return;
  }
  const room=snap.data();
  roomTitle.textContent=room.roomName;
  roomInfo.innerHTML=`📂 ${room.category}<br>👥 ${room.members.length} Members`;
}
loadRoom();

uploadBtn.onclick=()=>photoInput.click();

photoInput.onchange=async()=>{
  const files=[...photoInput.files];
  if(!files.length) return;
  uploadStatus.textContent="Uploading...";
  for(const file of files){
    const storageRef=ref(storage,`rooms/${roomId}/${Date.now()}_${file.name}`);
    await uploadBytes(storageRef,file);
    const url=await getDownloadURL(storageRef);
    await addDoc(collection(db,"rooms",roomId,"posts"),{
      imageUrl:url,
      fileName:file.name,
      uploader:auth.currentUser?.uid||"",
      createdAt:serverTimestamp(),
      reactions:{},
      commentCount:0
    });
  }
  uploadStatus.textContent="✅ Upload complete";
  loadFeed();
};

async function loadFeed(){
  feed.innerHTML="";
  const q=query(collection(db,"rooms",roomId,"posts"),orderBy("createdAt","desc"));
  const snaps=await getDocs(q);
  if(snaps.empty){
    feed.innerHTML="<p>No uploads yet...</p>";
    return;
  }
  snaps.forEach(d=>{
    const p=d.data();
    feed.innerHTML+=`
      <div class="post">
        <img src="${p.imageUrl}" style="max-width:100%;border-radius:8px;">
        <p>📷 ${p.fileName}</p>
        <button disabled>❤️ 0</button>
        <button disabled>💬 Comments (coming next)</button>
      </div><hr>`;
  });
}
loadFeed();
