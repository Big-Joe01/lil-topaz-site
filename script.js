import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore, collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-storage.js";
import { send } from 'https://cdn.jsdelivr.net/npm/emailjs-com@3.2.0/dist/email.min.js';

/* ---------------- Firebase Setup ---------------- */
const firebaseConfig = {
    apiKey: "AIzaSyBTWkA6GqCC6iOgFF8KRJEbXvMcZIWYdLQ",
    authDomain: "lil-topaz-site.firebaseapp.com",
    projectId: "lil-topaz-site",
    storageBucket: "lil-topaz-site.appspot.com",
    messagingSenderId: "516953080729",
    appId: "1:516953080729:web:b33274b53cf9f431328908",
    measurementId: "G-DP20NHRNPD"
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

/* ---------------- Floating Musical Notes ---------------- */
const notesContainer = document.createElement('div');
notesContainer.id = 'floating-notes';
document.body.appendChild(notesContainer);

const notesSymbols = ['♪','♫','♬','♩'];
const totalNotes = 50;

for(let i=0; i<totalNotes; i++){
  const note = document.createElement('div');
  note.classList.add('note');
  note.innerText = notesSymbols[Math.floor(Math.random()*notesSymbols.length)];

  note.style.left = Math.random() * window.innerWidth + 'px';
  note.style.top = Math.random() * window.innerHeight + 'px';
  note.style.fontSize = 15 + Math.random()*30 + 'px';
  note.style.opacity = 0.3 + Math.random()*0.7;
  note.style.animationDuration = 10 + Math.random()*15 + 's';
  note.style.animationDelay = Math.random()*10 + 's';

  notesContainer.appendChild(note);
}

/* ---------------- Load Music ---------------- */
const musicGrid = document.getElementById('musicGrid');
async function loadMusic() {
    const q = query(collection(db,'music'),orderBy('date','desc'));
    const snapshot = await getDocs(q);
    musicGrid.innerHTML = '';
    snapshot.forEach(doc=>{
        const data = doc.data();
        musicGrid.innerHTML += `
        <div class="track-card">
            <div class="track-cover"><img src="${data.coverURL}" alt="${data.title}"></div>
            <div class="track-info"><h4>${data.title}</h4><p>${data.artist}</p></div>
            <audio controls src="${data.audioURL}"></audio>
        </div>`;
    });
}
loadMusic();

/* ---------------- Load News ---------------- */
const newsGrid = document.getElementById('newsGrid');
async function loadNews() {
    const q = query(collection(db,'news'),orderBy('date','desc'));
    const snapshot = await getDocs(q);
    newsGrid.innerHTML = '';
    snapshot.forEach(doc=>{
        const data = doc.data();
        newsGrid.innerHTML += `
        <div class="news-card">
            <div class="news-image"><img src="${data.imageURL}" alt="${data.title}"></div>
            <div class="news-content"><h3>${data.title}</h3><p>${data.content}</p></div>
        </div>`;
    });
}
loadNews();

/* ---------------- Contact Form ---------------- */
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    send('service_9qy6krs','template_j1sptig',{
        from_name: contactForm.name.value,
        from_email: contactForm.email.value,
        message: contactForm.message.value
    },'67CJeUNIjhXya7vfv')
    .then(()=>{ alert('Message sent!'); contactForm.reset(); })
    .catch(err=>alert('Error: '+err));
});