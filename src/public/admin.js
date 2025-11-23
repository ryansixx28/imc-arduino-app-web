// admin.js - Panel de administración IMC + Arduino

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  orderBy,
  query
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

import {
  getAuth,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

// ⚠️ PEGAR AQUÍ TU CONFIG REAL DE FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyAQltdQ8DepySTX21ITF4BUg9MCmMA0FVI",
  authDomain: "appimc-29688.firebaseapp.com",
  databaseURL: "https://appimc-29688-default-rtdb.firebaseio.com",
  projectId: "appimc-29688",
  storageBucket: "appimc-29688.firebasestorage.app",
  messagingSenderId: "499002988782",
  appId: "1:499002988782:web:9953915cbe9f0ad6defbff"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Elementos del DOM
const tabla = document.getElementById("tablaRegistros");
const logoutBtn = document.getElementById("logoutBtn");

// Validar si el usuario está logueado
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "login.html";
  } else {
    cargarRegistros();
  }
});

// Cargar registros de Firestore
async function cargarRegistros() {
  tabla.innerHTML = "";

  const q = query(collection(db, "demoRegistros"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);

  snapshot.forEach((doc) => {
    const d = doc.data();
    const fecha = d.createdAt?.toDate().toLocaleString() ?? "—";

    tabla.innerHTML += `
      <tr>
        <td>${d.nombre}</td>
        <td>${d.correo}</td>
        <td>${d.telefono}</td>
        <td>${d.fechaDemo}</td>
        <td>${d.comentarios}</td>
        <td>${fecha}</td>
      </tr>
    `;
  });
}

// Cerrar sesión
logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "login.html";
});
