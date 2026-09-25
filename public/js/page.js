const fallbackCatalog = [
  {
    id: 1,
    name: "Polaroid Land Camera",
    label: "Tech retro",
    price: 145,
    icon: "◉",
    description: "Un appareil instantane iconique pour les images qui restent.",
  },
  {
    id: 2,
    name: "Walkman WM-2",
    label: "Tech retro",
    price: 89,
    icon: "▣",
    description:
      "Le lecteur nomade qui a donne un visage au son des annees 80.",
  },
  {
    id: 3,
    name: "Vase Memphis 1984",
    label: "Design",
    price: 120,
    icon: "◒",
    description: "Une piece graphique inspiree du mouvement Memphis.",
  },
  {
    id: 4,
    name: "Figurine Astro Boy",
    label: "Pop culture",
    price: 75,
    icon: "✦",
    description:
      "Une figurine culte pour les collectionneurs de science-fiction.",
  },
  {
    id: 5,
    name: "Game Boy Pocket",
    label: "Tech retro",
    price: 110,
    icon: "▤",
    description: "La console compacte qui tient dans toutes les poches.",
  },
  {
    id: 6,
    name: "Lampe Mushroom",
    label: "Design",
    price: 64,
    icon: "◓",
    description: "Une lampe douce aux lignes rondes pour un bureau singulier.",
  },
];

const euro = (value) => `${Number(value).toFixed(2).replace(".", ",")} EUR`;
const getProducts = async () => {
  try {
    const response = await fetch("/api/products");
    if (!response.ok) throw new Error("API indisponible");
    return response.json();
  } catch {
    return fallbackCatalog;
  }
};

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("collector-cart") || "[]");
  const count = document.querySelector("#cart-count");
  if (count) count.textContent = cart.length;
}

async function renderCatalogPage() {
  const grid = document.querySelector("#catalog-page-grid");
  if (!grid) return;
  const products = await getProducts();
  grid.innerHTML = products
    .map(
      (product) => `
    <article class="product-card">
      <a href="product.html?id=${product.id}" class="product-visual"><span class="product-icon">${product.icon}</span></a>
      <div class="product-meta"><p class="product-category">${product.label}</p><h3 class="product-name">${product.name}</h3><div class="product-bottom"><span class="product-price">${euro(product.price)}</span><button class="add-button" type="button" data-add="${product.id}">+</button></div></div>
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
    const cart = JSON.parse(localStorage.getItem("collector-cart") || "[]");
    cart.push(product);
    localStorage.setItem("collector-cart", JSON.stringify(cart));
    updateCartCount();
  });
}

async function renderProductPage() {
  const target = document.querySelector("#product-detail");
  if (!target) return;
  const id = new URLSearchParams(window.location.search).get("id");
  const product =
    (await getProducts()).find((item) => String(item.id) === id) ||
    fallbackCatalog[0];
  target.innerHTML = `<div class="detail-visual"><span class="product-icon">${product.icon}</span></div><div class="detail-copy"><p class="eyebrow">${product.label}</p><h1>${product.name}</h1><p class="detail-description">${product.description}</p><strong class="detail-price">${euro(product.price)}</strong><button class="primary-button" id="detail-add">Ajouter au panier</button></div>`;
  document.querySelector("#detail-add").addEventListener("click", () => {
    const cart = JSON.parse(localStorage.getItem("collector-cart") || "[]");
    cart.push(product);
    localStorage.setItem("collector-cart", JSON.stringify(cart));
    updateCartCount();
    document.querySelector("#detail-message").textContent =
      "Article ajoute au panier.";
  });
}

function renderCartPage() {
  const target = document.querySelector("#cart-page-items");
  if (!target) return;
  const cart = JSON.parse(localStorage.getItem("collector-cart") || "[]");
  target.innerHTML = cart.length
    ? cart
        .map(
          (item, index) =>
            `<div class="cart-page-line"><span class="cart-line-icon">${item.icon}</span><span>${item.name}</span><strong>${euro(item.price)}</strong><button class="remove-item" data-index="${index}">Retirer</button></div>`,
        )
        .join("")
    : "<p>Votre panier est vide.</p>";
  document.querySelector("#cart-page-total").textContent = euro(
    cart.reduce((sum, item) => sum + Number(item.price), 0),
  );
  target.onclick = (event) => {
    const button = event.target.closest("[data-index]");
    if (!button) return;
    cart.splice(Number(button.dataset.index), 1);
    localStorage.setItem("collector-cart", JSON.stringify(cart));
    renderCartPage();
    updateCartCount();
  };
}

updateCartCount();
renderCatalogPage();
renderProductPage();
renderCartPage();
