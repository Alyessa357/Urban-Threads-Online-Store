import { db, auth } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Cart number in navbar
const cartCount = document.getElementById("cartCount");


// UPDATE CART COUNT
async function updateCartCount(userId) {
  if (!cartCount) return;

  let totalItems = 0;

  try {
    // READ user's cart
    const querySnapshot = await getDocs(
      collection(db, "users", userId, "cart")
    );

    querySnapshot.forEach((doc) => {
      const item = doc.data();

      // Add quantity of each item
      totalItems += item.quantity;
    });

    // Show total in navbar
    cartCount.textContent = totalItems;

  } catch (error) {
    console.error("Cart count error:", error);
  }
}


// AUTH STATE
auth.onAuthStateChanged((user) => {
  if (user) {
    updateCartCount(user.uid);
  } else {
    cartCount.textContent = 0;
  }
});

export { updateCartCount };