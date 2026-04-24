import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const featuredContainer = document.getElementById("featuredProducts");


// LOAD FEATURED PRODUCTS
async function loadFeaturedProducts() {
  try {
    const querySnapshot = await getDocs(collection(db, "products"));

    querySnapshot.forEach((firebaseDoc) => {
      const product = firebaseDoc.data();

      // only show featured items
      if (!product.featured) return;

      const card = document.createElement("div");
      card.classList.add("featured-card");

      card.innerHTML = `
        <img src="${product.imageURL}" alt="${product.name}">

        <div class="featured-info">
          <h3>${product.name}</h3>
          <div class="featured-price">$${product.price}</div>
          <a href="shop.html">Shop Now</a>
        </div>
      `;

      featuredContainer.appendChild(card);
    });

  } catch (error) {
    console.error(error);
  }
}

loadFeaturedProducts();