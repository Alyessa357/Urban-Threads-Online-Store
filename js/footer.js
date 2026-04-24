import { showToast } from "./toast.js";

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();

    showToast("Thank you for subscribing!");

    newsletterForm.reset();
  });
}