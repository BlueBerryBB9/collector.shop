async function renderCatalogPage() {
  const grid = document.querySelector("#catalog-page-grid");
  if (!grid) return;
  const products = await CollectorShop.getProducts();
  grid.innerHTML = products
    .map(
      (product) => `
    <article class="product-card">
      <a href="product.html?id=${product.id}" class="product-visual"><span class="product-icon">${product.icon}</span></a>
      <div class="product-meta"><p class="product-category">${product.label}</p><h3 class="product-name">${product.name}</h3><div class="product-bottom">      <span class="product-price">${CollectorShop.formatPrice(product.price)}</span><button class="add-button" type="button" data-add="${product.id}">+</button></div></div>
    </article>
  `,
    )
    .join("");
  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (!button) return;
    event.preventDefault();
    const product = products.find(
      (item) => item.id === Number(button.dataset.add),
    );
    if (!product) return;
    CollectorShop.addToCart(product);
    CollectorShop.updateCartCount();
  });
}

async function renderProductPage() {
  const target = document.querySelector("#product-detail");
  if (!target) return;
  const id = new URLSearchParams(window.location.search).get("id");
  const product =
    (await CollectorShop.getProducts()).find((item) => String(item.id) === id) ||
    CollectorShop.fallbackProducts[0];
  target.innerHTML = `<div class="detail-visual"><span class="product-icon">${product.icon}</span></div><div class="detail-copy"><p class="eyebrow">${product.label}</p><h1>${product.name}</h1><p class="detail-description">${product.description}</p><strong class="detail-price">${CollectorShop.formatPrice(product.price)}</strong><button class="primary-button" id="detail-add">Ajouter au panier</button></div>`;
  document.querySelector("#detail-add").addEventListener("click", () => {
    CollectorShop.addToCart(product);
    CollectorShop.updateCartCount();
    document.querySelector("#detail-message").textContent =
      "Article ajoute au panier.";
  });
}

function renderCartPage() {
  const target = document.querySelector("#cart-page-items");
  if (!target) return;
  const cart = CollectorShop.getCart();
  target.innerHTML = cart.length
    ? cart
        .map(
          (item, index) =>
            `<div class="cart-page-line"><span class="cart-line-icon">${item.icon}</span><span>${item.name}</span><strong>${CollectorShop.formatPrice(item.price)}</strong><button class="remove-item" data-index="${index}">Retirer</button></div>`,
        )
        .join("")
    : "<p>Votre panier est vide.</p>";
  document.querySelector("#cart-page-total").textContent =
    CollectorShop.formatPrice(
      cart.reduce((sum, item) => sum + Number(item.price), 0),
    );
  target.onclick = (event) => {
    const button = event.target.closest("[data-index]");
    if (!button) return;
    cart.splice(Number(button.dataset.index), 1);
    CollectorShop.saveCart(cart);
    renderCartPage();
    CollectorShop.updateCartCount();
  };
}

document.querySelector("#clear-cart-button")?.addEventListener("click", () => {
  CollectorShop.saveCart([]);
  renderCartPage();
  CollectorShop.updateCartCount();
});

CollectorShop.updateCartCount();
renderCatalogPage();
renderProductPage();
renderCartPage();
