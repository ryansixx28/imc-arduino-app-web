// login.js - Admin Login IMC + Arduino

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

// ⚠️ Pega tu config REAL aquí (la misma que usas en app.js)
const firebaseConfig = {
  apiKey: "AIzaSyAQltdQ8DepySTX21ITF4BUg9MCmMA0FVI",
  authDomain: "appimc-29688.firebaseapp.com",
  databaseURL: "https://appimc-29688-default-rtdb.firebaseio.com",
  projectId: "appimc-29688",
  storageBucket: "appimc-29688.firebasestorage.app",
  messagingSenderId: "499002988782",
  appId: "1:499002988782:web:9953915cbe9f0ad6defbff"
};


console.log("[LOGIN] Iniciando Firebase…");
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
console.log("[LOGIN] Firebase listo");

const loginForm = document.getElementById("loginForm");
const msg = document.getElementById("msg");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.textContent = "";
  msg.style.color = "black";

  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value;

  console.log("[LOGIN] Enviando credenciales:", email);

  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    console.log("[LOGIN] Login OK, usuario:", cred.user.uid);

    msg.textContent = "Ingreso correcto, redirigiendo…";
    msg.style.color = "green";

    // Redirigir al panel
    window.location.href = "admin.html";

  } catch (err) {
    console.error("[LOGIN] Error en login:", err);
    msg.textContent = `Error: ${err.code || "login fallido"}`;
    msg.style.color = "red";
  }
});
