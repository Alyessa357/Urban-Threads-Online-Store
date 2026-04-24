import { updateCartCount } from "./cartCount.js";
import { db, auth } from "./firebase.js";
import { collection, getDocs, doc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { showToast } from "./toast.js";

const cartContainer = document.getElementById("cartContainer");
const cartTotal = document.getElementById("cartTotal");
const emptyCart = document.getElementById("emptyCart");


// READ CART ITEMS
auth.onAuthStateChanged(async (user) => {
  if (!user) {
    alert("Please login first.");
    window.location.href = "index.html";
    return;
  }

  loadCart(user.uid);
});

async function loadCart(userId) {
  cartContainer.innerHTML = "";
  let total = 0;

  const querySnapshot = await getDocs(collection(db, "users", userId, "cart"));

  // Empty cart state
  if (querySnapshot.empty) {
    emptyCart.classList.remove("hidden");
    cartItemsContainer.innerHTML = "";
    cartTotal.textContent = "";
    return;
  } else {
    emptyCart.classList.add("hidden");
  }

  querySnapshot.forEach((firebaseDoc) => {
    const item = firebaseDoc.data();
    const itemId = firebaseDoc.id;

    total += item.price * item.quantity;

    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");

    cartItem.innerHTML = `
      <img src="${item.imageURL}">
      <div class="cart-details">
        <h3>${item.name}</h3>
        <p>Quantity: ${item.quantity}</p>
        <p>$${item.price}</p>
      </div>
      <button class="remove-btn" data-id="${itemId}">
        Remove
      </button>
    `;

    cartContainer.appendChild(cartItem);
  });

  cartTotal.textContent = `Total: $${total.toFixed(2)}`;

  attachRemoveButtons(userId);
}


// DELETE CART ITEM
function attachRemoveButtons(userId) {
  const buttons = document.querySelectorAll(".remove-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", async () => {
      const productId = button.dataset.id;

      await deleteDoc(doc(db, "users", userId, "cart", productId));

      updateCartCount(userId);

      loadCart(userId);

      showToast("Item removed from cart");
    });
  });

  
}