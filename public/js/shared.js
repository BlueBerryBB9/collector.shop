(() => {
  const cartStorageKey = "collector-cart";
  const fallbackProducts = [
    {
      id: 1,
      name: "Polaroid Land Camera",
      category: "tech",
      label: "Tech retro",
      price: 145,
      icon: "◉",
      description: "Un appareil instantane iconique pour les images qui restent.",
    },
    {
      id: 2,
      name: "Walkman WM-2",
      category: "tech",
      label: "Tech retro",
      price: 89,
      icon: "▣",
      description:
        "Le lecteur nomade qui a donne un visage au son des annees 80.",
    },
    {
      id: 3,
      name: "Vase Memphis 1984",
      category: "design",
      label: "Design",
      price: 120,
      icon: "◒",
      description: "Une piece graphique inspiree du mouvement Memphis.",
    },
    {
      id: 4,
      name: "Figurine Astro Boy",
      category: "pop",
      label: "Pop culture",
      price: 75,
      icon: "✦",
      description:
        "Une figurine culte pour les collectionneurs de science-fiction.",
    },
    {
      id: 5,
      name: "Game Boy Pocket",
      category: "tech",
      label: "Tech retro",
      price: 110,
      icon: "▤",
      description: "La console compacte qui tient dans toutes les poches.",
    },
    {
      id: 6,
      name: "Lampe Mushroom",
      category: "design",
      label: "Design",
      price: 64,
      icon: "◓",
      description: "Une lampe douce aux lignes rondes pour un bureau singulier.",
    },
  ];

  function formatPrice(value) {
    return `${Number(value).toFixed(2).replace(".", ",")} EUR`;
  }

  function getCart() {
    try {
      const cart = JSON.parse(localStorage.getItem(cartStorageKey) || "[]");
      return Array.isArray(cart) ? cart : [];
    } catch (error) {
      console.warn("Impossible de lire le panier enregistre.", error);
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  }

  function addToCart(product) {
    const cart = getCart();
    cart.push(product);
    saveCart(cart);
    return cart;
  }

  async function getProducts() {
    try {
      const response = await fetch("/api/products");
      if (!response.ok) throw new Error("API indisponible");
      return await response.json();
    } catch {
      return fallbackProducts;
    }
  }

  function updateCartCount() {
    const count = document.querySelector("#cart-count");
    if (count) count.textContent = getCart().length;
  }

  window.CollectorShop = Object.freeze({
    addToCart,
    fallbackProducts,
    formatPrice,
    getCart,
    getProducts,
    saveCart,
    updateCartCount,
  });
})();
