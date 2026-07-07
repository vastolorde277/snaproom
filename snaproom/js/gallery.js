import {db} from './firebase.js';
import {collection,getDocs} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
const room=new URLSearchParams(location.search).get('room');
const g=document.getElementById('galleryGrid');
(async()=>{const s=await getDocs(collection(db,'rooms',room,'posts'));s.forEach(d=>{const p=d.data();g.innerHTML+=`<img src="${p.imageUrl}" style="width:180px;margin:8px;border-radius:8px">`;});})();