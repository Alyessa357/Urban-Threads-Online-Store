const modal = document.getElementById("authModal");
const signupBtn = document.getElementById("signupBtn");
const loginBtn = document.getElementById("loginBtn");
const closeBtn = document.querySelector(".close");
const modalTitle = document.getElementById("modalTitle");

let mode = "login";


//  OPEN SIGNUP MODAL
signupBtn?.addEventListener("click", () => {
  modal.classList.remove("hidden");
  modalTitle.textContent = "Sign Up";
  mode = "signup";
});


// OPEN LOGIN MODAL
loginBtn?.addEventListener("click", () => {
  modal.classList.remove("hidden");
  modalTitle.textContent = "Login";
  mode = "login";
});


// CLOSE MODAL
closeBtn?.addEventListener("click", closeModal);


// CLOSE FUNCTION
function closeModal() {
  modal.classList.add("hidden");

  // Clear form fields
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
}

export { mode, closeModal };