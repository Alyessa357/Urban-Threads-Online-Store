import { db, auth } from "./firebase.js";
import { collection, getDocs, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { updateCartCount } from "./cartCount.js";
import { showToast } from "./toast.js";


const productsContainer = document.getElementById("productsContainer");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const productModal = document.getElementById("productModal");
const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
const modalAddToCart = document.getElementById("modalAddToCart");
const closeProductModal = document.getElementById("closeProductModal");


let allProducts = [];
let currentCategory = "All";
let selectedProductId = null;


// APPLY FILTERS
function applyFilters() {
  const searchText = searchInput.value.toLowerCase();

  let filteredProducts = allProducts;

  // category filter
  if (currentCategory !== "All") {
    filteredProducts = filteredProducts.filter(product =>
      product.category === currentCategory
    );
  }

  // search filter
  filteredProducts = filteredProducts.filter(product =>
    product.name.toLowerCase().includes(searchText) ||
    product.description.toLowerCase().includes(searchText)
  );

  displayProducts(filteredProducts);
}


// LOAD PRODUCTS
async function loadProducts() {
  try {
    const querySnapshot = await getDocs(collection(db, "products"));

    allProducts = [];

    querySnapshot.forEach((firebaseDoc) => {
      allProducts.push({
        id: firebaseDoc.id,
        ...firebaseDoc.data()
      });
    });

    displayProducts(allProducts);

  } catch (error) {
    console.error(error);
  }
}


// DISPLAY PRODUCTS
function displayProducts(products) {
  productsContainer.innerHTML = "";

  products.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");

    productCard.innerHTML = `
      <img src="${product.imageURL}" alt="${product.name}" class="product-image" data-id="${product.id}">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price">$${product.price}</div>
        <button class="add-cart-btn" data-id="${product.id}">
          Add to Cart
        </button>
      </div>
    `;

    productsContainer.appendChild(productCard);
  });

  attachCartButtons();
  
}


// FILTER PRODUCTS
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;

    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    applyFilters();
  });
});


// LIVE SEARCH - SEARCH BAR
searchInput.addEventListener("input", () => {
  applyFilters();
});


// ADD TO CART
function attachCartButtons() {
  const buttons = document.querySelectorAll(".add-cart-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", async () => {
      const user = auth.currentUser;

      if (!user) {
        showToast("Please login first", "error");
        return;
      }

      const productId = button.dataset.id;

      await addToCart(user.uid, productId);
    });
  });
}


// CREATE / UPDATE CART
async function addToCart(userId, productId) {
  try {
    const productRef = doc(db, "products", productId);
    const productSnap = await getDoc(productRef);

    const product = productSnap.data();

    // Save the cart under each user’s document in Firestore
    const cartRef = doc(db, "users", userId, "cart", productId);
    const cartSnap = await getDoc(cartRef);

    if (cartSnap.exists()) {
      const existingItem = cartSnap.data();

      await setDoc(cartRef, {
        ...existingItem,
        quantity: existingItem.quantity + 1
      });

    } else {
      await setDoc(cartRef, {
        name: product.name,
        price: product.price,
        imageURL: product.imageURL,
        quantity: 1
      });
    }

    showToast("Added to cart");
    updateCartCount(userId);

  } catch (error) {
    console.error(error);
    showToast(error.message, "error");
  }
}


// PRODUCT QUICK VIEW MODAL
function attachProductModal() {
  productsContainer.addEventListener("click", (e) => {
    const clickedImage = e.target.closest(".product-image");

    if (!clickedImage) return;

    const productId = clickedImage.dataset.id;

    const product = allProducts.find(p => p.id === productId);

    if (!product) return;

    selectedProductId = productId;

    modalImage.src = product.imageURL;
    modalName.textContent = product.name;
    modalDescription.textContent = product.description;
    modalPrice.textContent = `$${product.price}`;

    productModal.classList.remove("hidden");
  });
}


// CLOSE MODAL
closeProductModal.addEventListener("click", () => {
  productModal.classList.add("hidden");
});

productModal.addEventListener("click", (e) => {
  if (e.target === productModal) {
    productModal.classList.add("hidden");
  }
});


// ADD TO CART FROM MODAL
modalAddToCart.addEventListener("click", async () => {
  const user = auth.currentUser;

  if (!user) {
    showToast("Please login first", "error");
    return;
  }

  await addToCart(user.uid, selectedProductId);

  productModal.classList.add("hidden");
});


attachProductModal();
loadProducts();