// SHOW TOAST FUNCTION
function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");

  if (!container) return;

  const toast = document.createElement("div");
  toast.classList.add("toast", type);
  toast.textContent = message;

  container.appendChild(toast);

  // small delay so animation works
  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  // remove after 3 seconds
  setTimeout(() => {
    toast.classList.remove("show");

    setTimeout(() => {
      toast.remove();
    }, 400);

  }, 3000);
}

export { showToast };