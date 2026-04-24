import { auth } from "./firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { mode, closeModal } from "./main.js";
import { showToast } from "./toast.js";


// Buttons
const authSubmit = document.getElementById("authSubmit");
const logoutBtn = document.getElementById("logoutBtn");
const userEmail = document.getElementById("userEmail");
const signupBtn = document.getElementById("signupBtn");
const loginBtn = document.getElementById("loginBtn");


//  SIGNUP / LOGIN
authSubmit?.addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    if (mode === "signup") {
  await createUserWithEmailAndPassword(auth, email, password);
  showToast("Account created successfully");
} else {
  await signInWithEmailAndPassword(auth, email, password);
  showToast("Logged in successfully");
}

  } catch (error) {
    showToast(error.message, "error");
  }

  // Close modal after success
  closeModal();
});


// LOGOUT
logoutBtn?.addEventListener("click", async () => {
  await signOut(auth);
});


// AUTH STATE LISTENER
onAuthStateChanged(auth, (user) => {
  if (user) {
    // User logged in
    userEmail.textContent = user.email;

    signupBtn?.classList.add("hidden");
    loginBtn?.classList.add("hidden");

    logoutBtn?.classList.remove("hidden");

  } else {
    // User logged out
    userEmail.textContent = "";

    signupBtn?.classList.remove("hidden");
    loginBtn?.classList.remove("hidden");

    logoutBtn?.classList.add("hidden");
  }
});