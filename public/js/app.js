// Etat partage par les filtres, la recherche et le panier.
let products = CollectorShop.fallbackProducts;
const state = {
  category: "all",
  search: "",
  cart: CollectorShop.getCart(),
};
const grid = document.querySelector("#product-grid");
const emptyState = document.querySelector("#empty-state");
const cartDrawer = document.querySelector("#cart-drawer");
const overlay = document.querySelector("#overlay");
const cartItems = document.querySelector("#cart-items");
const toast = document.querySelector("#toast");

function visibleProducts() {
  // La recherche et le filtre sont appliques ensemble avant le rendu.
  return products.filter((product) => {
    const matchesCategory =
      state.category === "all" || product.category === state.category;
    const matchesSearch = `${product.name} ${product.label}`
      .toLowerCase()
      .includes(state.search.toLowerCase());
    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  // Le catalogue est reconstruit a chaque changement de filtre ou de recherche.
  if (!grid || !emptyState) return;
  const visible = visibleProducts();
  grid.innerHTML = visible
    .map(
      (product, index) => `
    <article class="product-card" style="animation-delay: ${index * 45}ms">
      <div class="product-visual"><span class="product-icon">${product.icon}</span></div>
      <div class="product-meta">
        <p class="product-category">${product.label}</p>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-bottom">
          <span class="product-price">${CollectorShop.formatPrice(product.price)}</span>
          <button class="add-button" type="button" data-add="${product.id}" aria-label="Ajouter ${product.name} au panier">+</button>
        </div>
      </div>
    </article>
  `,
    )
    .join("");
  emptyState.hidden = visible.length > 0;
}

function renderCart() {
  // Le panier est conserve dans le navigateur pour rester disponible apres rechargement.
  if (!cartItems) return;
  CollectorShop.saveCart(state.cart);
  const total = state.cart.reduce((sum, item) => sum + item.price, 0);
  CollectorShop.updateCartCount();
  document.querySelector("#cart-total").textContent =
    CollectorShop.formatPrice(total);
  cartItems.innerHTML = state.cart.length
    ? state.cart
        .map(
          (item) => `
    <div class="cart-line">
      <span class="cart-line-icon">${item.icon}</span>
      <div class="cart-line-info"><p class="cart-line-name">${item.name}</p><span class="cart-line-price">${CollectorShop.formatPrice(item.price)}</span></div>
      <button class="remove-item" type="button" data-remove="${item.id}">Retirer</button>
    </div>
  `,
        )
        .join("")
    : '<p class="empty-cart">Votre selection est vide.<br />Ajoutez une trouvaille pour la voir apparaitre ici.</p>';
}

function showToast(message) {
  // Petit retour visuel apres une action utilisateur.
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(
    () => toast.classList.remove("visible"),
    2200,
  );
}

function toggleCart(open) {
  // Le panneau bloque le defilement de la page lorsqu'il est ouvert.
  cartDrawer.classList.toggle("open", open);
  cartDrawer.setAttribute("aria-hidden", String(!open));
  overlay.hidden = !open;
  document.body.style.overflow = open ? "hidden" : "";
}

// Recherche instantanee dans le catalogue.
document.querySelector("#search-input")?.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderProducts();
});

// Un seul ecouteur gere tous les boutons de categorie.
document.querySelector("#filters")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  document
    .querySelectorAll(".filter")
    .forEach((filter) => filter.classList.toggle("active", filter === button));
  renderProducts();
});

// Delegation d'evenement pour les boutons ajoutes dynamiquement.
grid?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = products.find(
    (item) => item.id === Number(button.dataset.add),
  );
  if (!product) return;
  state.cart.push(product);
  renderCart();
  showToast(`${product.name} a rejoint votre selection.`);
});

// Suppression d'un article depuis le panneau panier.
cartItems?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  const index = state.cart.findIndex(
    (item) => item.id === Number(button.dataset.remove),
  );
  state.cart.splice(index, 1);
  renderCart();
});

// Ouverture et fermeture du panier.
document
  .querySelector("#cart-button")
  ?.addEventListener("click", () => toggleCart(true));
document
  .querySelector("#close-cart")
  ?.addEventListener("click", () => toggleCart(false));
overlay?.addEventListener("click", () => toggleCart(false));
document.querySelector("#checkout-button")?.addEventListener("click", () => {
  // La commande est uniquement simulee dans cette version statique.
  if (!state.cart.length) return showToast("Votre panier est encore vide.");
  state.cart = [];
  renderCart();
  showToast("Commande simulee. Merci pour votre curiosite !");
});

// Premier rendu au chargement de la page.
async function loadProducts() {
  products = await CollectorShop.getProducts();
  renderProducts();
}

// Premier rendu au chargement de la page, puis synchronisation avec l'API.
renderProducts();
renderCart();
loadProducts();
