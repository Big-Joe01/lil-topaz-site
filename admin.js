import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-storage.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

// Firebase config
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
const auth = getAuth(app);

// Elements
const loginDiv = document.getElementById('loginDiv');
const dashboard = document.getElementById('adminDashboard');
const loginBtn = document.getElementById('loginBtn');

// Login functionality
loginBtn.addEventListener('click', async () => {
    const email = document.getElementById('adminEmail').value;
    const password = document.getElementById('adminPassword').value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        loginDiv.style.display = 'none';
        dashboard.style.display = 'block';
        alert('Login successful!');
    } catch (e) {
        alert('Login failed: ' + e.message);
    }
});

/* -------------------- Music Upload -------------------- */
const musicForm = document.getElementById('musicUploadForm');
musicForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('trackTitle').value;
    const artist = document.getElementById('trackArtist').value;
    const coverFile = document.getElementById('trackCover').files[0];
    const audioFile = document.getElementById('trackAudio').files[0];

    if (!title || !artist || !coverFile || !audioFile) return alert('All fields are required!');

    try {
        const coverRef = ref(storage, `covers/${coverFile.name}`);
        const audioRef = ref(storage, `audio/${audioFile.name}`);

        await uploadBytes(coverRef, coverFile);
        await uploadBytes(audioRef, audioFile);

        const coverURL = await getDownloadURL(coverRef);
        const audioURL = await getDownloadURL(audioRef);

        await addDoc(collection(db, 'music'), { title, artist, coverURL, audioURL, date: serverTimestamp() });
        alert('Music uploaded successfully!');
        musicForm.reset();
    } catch (err) {
        console.error(err);
        alert('Error uploading music: ' + err.message);
    }
});

/* -------------------- News Upload -------------------- */
const newsForm = document.getElementById('newsUploadForm');
newsForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('newsTitle').value;
    const content = document.getElementById('newsContent').value;
    const imageFile = document.getElementById('newsImage').files[0];

    if (!title || !content || !imageFile) return alert('All fields are required!');

    try {
        const imageRef = ref(storage, `news/${imageFile.name}`);
        await uploadBytes(imageRef, imageFile);
        const imageURL = await getDownloadURL(imageRef);

        await addDoc(collection(db, 'news'), { title, content, imageURL, date: serverTimestamp() });
        alert('News posted successfully!');
        newsForm.reset();
    } catch (err) {
        console.error(err);
        alert('Error posting news: ' + err.message);
    }
});