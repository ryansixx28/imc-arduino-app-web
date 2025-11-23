// app.js - Landing IMC + Arduino usando Firestore

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// ⚠️ Pega aquí TU configuración real desde la consola de Firebase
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
const db = getFirestore(app);

// Elementos del formulario
const form = document.getElementById("demoForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.textContent = "";

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const fechaDemo = document.getElementById("fechaDemo").value;
  const comentarios = document.getElementById("comentarios").value.trim();

  // 🔎 Validaciones básicas
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const telRegex = /^[0-9]{10}$/;

  if (nombre.length < 3) {
    msg.textContent = "Nombre muy corto";
    msg.style.color = "red";
    return;
  }

  if (!emailRegex.test(correo)) {
    msg.textContent = "Correo no válido";
    msg.style.color = "red";
    return;
  }

  if (!telRegex.test(telefono)) {
    msg.textContent = "Teléfono debe tener 10 dígitos";
    msg.style.color = "red";
    return;
  }

  if (!fechaDemo) {
    msg.textContent = "Selecciona una fecha";
    msg.style.color = "red";
    return;
  }

  try {
    // 👇 Guardar en colección demoRegistros
    await addDoc(collection(db, "demoRegistros"), {
      nombre,
      correo,
      telefono,
      fechaDemo,
      comentarios,
      createdAt: serverTimestamp()
    });

    msg.textContent = "Registro enviado correctamente";
    msg.style.color = "green";
    form.reset();
  } catch (error) {
    console.error("Error al guardar en Firestore:", error);
    msg.textContent = "Error al enviar datos, intenta de nuevo";
    msg.style.color = "red";
  }
});
