/*
  FAST-SPORTS — SCRIPT COMPLET

  WhatsApp : 212631974574
  Panier : ajout, quantités, suppression et commande WhatsApp.
*/

const WHATSAPP_NUMBER = "212631974574";

const products = [
  {
    name: "Ensemble t-shirt + short RWS noir et rouge",
    category: "Kickboxing",
    price: "150 DH",
    description: "Ensemble t-shirt et short de combat noir à motif rouge dégradé.",
    image: "e1.jpeg",
    sizes: ["Enfant 6-8 ans", "Enfant 10-12 ans", "S", "M", "L", "XL"]
  },
  {
    name: "Ensemble t-shirt + short RWS blanc et orange",
    category: "Kickboxing",
    price: "150 DH",
    description: "Ensemble t-shirt et short de combat blanc à motif orange et rouge dégradé.",
    image: "e2.jpeg",
    sizes: ["Enfant 6-8 ans", "Enfant 10-12 ans", "S", "M", "L", "XL"]
  },
    {
    name: "Ensemble t-shirt + short de combat noir et jaune",
    category: "Kickboxing",
    price: "170 DH",
    description: "Ensemble t-shirt gris et noir avec short noir, détails jaune fluo.",
    image: "e3.jpeg",
    sizes: ["Enfant 6-8 ans", "Enfant 10-12 ans", "S", "M", "L", "XL"]
  },
    {
    name: "Ensemble t-shirt + short de combat bleu et rouge",
    category: "Kickboxing",
    price: "170 DH",
    description: "Ensemble t-shirt et short bleu royal à motifs rouges et blancs, étoiles sur les épaules.",
    image: "e4.jpeg",
    sizes: ["Enfant 6-8 ans", "Enfant 10-12 ans", "S", "M", "L", "XL"]
  },
  {
    name: "Ensemble t-shirt + short de combat blanc et bleu",
    category: "Kickboxing",
    price: "170 DH",
    description: "Ensemble t-shirt et short blancs à rayures bleues et rouges, étoiles bleu marine sur les épaules.",
    image: "e5.jpeg",
    sizes: ["Enfant 6-8 ans", "Enfant 10-12 ans", "S", "M", "L", "XL"]
  },
  {
    name: "Protège-tibias et pieds Ghost Wolon rouge",
    category: "Kickboxing",
    price: "250 DH",
    description: "Protection rouge pour les tibias et les pieds.",
    image: "pt1.jpeg",
    sizes: []
  },
  {
    name: "Protège-tibias et pieds Ghost Wolon orange",
    category: "Kickboxing",
    price: "250 DH",
    description: "Protection orange pour les tibias et les pieds.",
    image: "pt2.jpeg",
    sizes: []
  },
  {
    name: "Protège-tibias et pieds Ghost Wolon bleu",
    category: "Kickboxing",
    price: "250 DH",
    description: "Protection bleue pour les tibias et les pieds.",
    image: "pt3.jpeg",
    sizes: []
  },
  {
    name: "Protège-tibias et pieds Ghost Wolon jaune",
    category: "Kickboxing",
    price: "250 DH",
    description: "Protection jaune fluo pour les tibias et les pieds.",
    image: "pt4.jpeg",
    sizes: []
  },
  {
    name: "Bandes de boxe FAFA 5 m",
    category: "Kickboxing",
    price: "50 DH",
    description: "Bandes de maintien de 5 m. Couleurs : bleu, noir ou rouge.",
    image: "b1.jpeg",
    sizes: ["Bleu", "Noir", "Rouge"]
  },
  {
    name: "Bandes de boxe Pakka / Baklee 3,5 m",
    category: "Kickboxing",
    price: "35 DH",
    description: "Bandes de maintien de 3,5 m, plusieurs couleurs.",
    image: "b2.jpeg",
    sizes: ["Blanc Pakka", "Bleu Pakka", "Rouge Pakka", "Noir Baklee"]
  },
  {
    name: "Gants MMA FAFA rouges",
    category: "Kickboxing",
    price: "150 DH",
    description: "Mitaines rouges à doigts ouverts avec fermeture au poignet.",
    image: "m1.jpeg",
    sizes: []
  },
  {
    name: "Gants MMA FAFA bleus",
    category: "Kickboxing",
    price: "150 DH",
    description: "Mitaines bleues à doigts ouverts avec fermeture au poignet.",
    image: "m2.jpeg",
    sizes: []
  },
  {
    name: "Gilet de running",
    category: "Running",
    price: "140 DH",
    description: "Gilet noir avec poches et bandes réfléchissantes.",
    image: "gi.jpeg",
    sizes: []
  },
    {
    name: "Rouleau de massage FAFA",
    category: "Musculation",
    price: "130 DH",
    description: "Rouleau à picots pour le massage et la récupération musculaire.",
    image: "r1.jpeg",
    sizes: ["Orange", "Violet"]
  },
   {
    name: "Cônes d'entraînement FAFA 23 cm",
    category: "Football",
    price: "100 DH",
    description: "Lot de 6 cônes percés, 23 cm, en couleurs fluo.",
    image: "f1.jpeg",
    sizes: []
  },
  {
    name: "Marqueurs triangulaires FAFA",
    category: "Football",
    price: "100 DH",
    description: "Set de 40 marqueurs triangulaires de 18 cm, 4 couleurs.",
    image: "f2.jpeg",
    sizes: []
  },
  {
    name: "Disques d'entraînement FAFA 20x8 cm",
    category: "Football",
    price: "100 DH",
    description: "Lot de 10 disques à fentes, couleurs très visibles.",
    image: "f3.jpeg",
    sizes: []
  },
  {
    name: "Cônes Helix FAFA 6 pouces",
    category: "Football",
    price: "100 DH",
    description: "Lot de 10 cônes ajourés, stables et résistants.",
    image: "f4.jpeg",
    sizes: []
  },
  {
    name: "Mini haies d'entraînement",
    category: "Football",
    price: "35 DH",
    description: "Haies pour exercices de vitesse et de coordination.",
    image: "f5.jpeg",
    sizes: []
  },
  {
    name: "Échelle d'agilité",
    category: "Football",
    price: "150 DH",
    description: "Échelle de rythme pour travailler appuis et vitesse.",
    image: "f6.jpeg",
    sizes: []
  },
  {
    name: "Disques plats multicolores avec support",
    category: "Football",
    price: "130 DH",
    description: "Lot de disques plats de marquage avec support de transport.",
    image: "f7.jpeg",
    sizes: []
  },
    {
    name: "Gants de boxe pro wolon",
    category: "Kickboxing",
    price: "270 DH",
    description: "Gants bleus avec fermeture au poignet.",
    image: "i.jpeg",
    sizes: ["10 oz", "12 oz", "14 oz"]
  },
  {
    name: "Gants de boxe pro wolon",
    category: "Kickboxing",
    price: "270 DH",
    description: "Gants rouges avec fermeture au poignet.",
    image: "i2.jpeg",
    sizes: ["10 oz", "12 oz", "14 oz"]
  },
   {
    name: "Gants de boxe pro wolon",
    category: "Kickboxing",
    price: "270 DH",
    description: "Gants noirs avec fermeture au poignet.",
    image: "i3.jpeg",
    sizes: ["10 oz", "12 oz", "14 oz"]
  },
   {
    name: "Gants de boxe baklee",
    category: "Kickboxing",
    price: "170 DH",
    description: "Gants bleus avec fermeture au poignet.",
    image: "o.jpeg",
    sizes: ["6 oz","8 oz","10 oz", "12 oz", "14 oz"]
  },
  {
    name: "Gants de boxe baklee",
    category: "Kickboxing",
    price: "170 DH",
    description: "Gants rouges avec fermeture au poignet.",
    image: "o2.jpeg",
    sizes: ["6 oz","8 oz","10 oz", "12 oz", "14 oz"]
  },
  {
    name: "Gants de boxe baklee",
    category: "Kickboxing",
    price: "170 DH",
    description: "Gants noirs avec fermeture au poignet.",
    image: "o3.jpeg",
    sizes: ["6 oz","8 oz","10 oz", "12 oz", "14 oz"]
  },
   {
    name: "Gants de boxe venum",
    category: "Kickboxing",
    price: "250 DH",
    description: "Gants noirs avec fermeture au poignet.",
    image: "p.jpeg",
    sizes: ["6 oz","8 oz","10 oz", "12 oz", "14 oz", "16 oz"]
  },
   {
    name: "Gants de boxe venum",
    category: "Kickboxing",
    price: "250 DH",
    description: "Gants noirs avec fermeture au poignet.",
    image: "p2.jpeg",
    sizes: ["6 oz","8 oz","10 oz", "12 oz", "14 oz", "16 oz"]
  },
  {
    name: "Gants de boxe venum",
    category: "Kickboxing",
    price: "250 DH",
    description: "Gants vert miliaire avec fermeture au poignet.",
    image: "p3.jpeg",
    sizes: ["6 oz","8 oz","10 oz", "12 oz", "14 oz", "16 oz"]
  },
  {
    name: "Gants de boxe venum",
    category: "Kickboxing",
    price: "250 DH",
    description: "Gants vert miliaire avec fermeture au poignet.",
    image: "p4.jpeg",
    sizes: ["6 oz","8 oz","10 oz", "12 oz", "14 oz", "16 oz"]
  },
  {
    name: "Gants de boxe venum",
    category: "Kickboxing",
    price: "250 DH",
    description: "Gants noirs rouges avec fermeture au poignet.",
    image: "p5.jpeg",
    sizes: ["6 oz","8 oz","10 oz", "12 oz", "14 oz", "16 oz"]
  },
  {
    name: "Pattes d'ours Ghost",
    category: "Kickboxing",
    price: "180 DH",
    description: "Cibles de frappe noires et blanches.",
    image: "a.jpeg",
    sizes: []
  },
   {
    name: "Pattes d'ours Ghost",
    category: "Kickboxing",
    price: "180 DH",
    description: "Cibles de frappe noires et rouges.",
    image: "a2.jpeg",
    sizes: []
  },
   {
    name: "Pattes RDX",
    category: "Kickboxing",
    price: "180 DH",
    description: "Cibles de frappe noires et rouges blanches .",
    image: "a3.jpeg",
    sizes: []
  },
  {
    name: "Paos Baklee",
    category: "Kickboxing",
    price: "270 DH",
    description: "Boucliers de frappe pour coups de pied et de poing.",
    image: "d.jpeg",
    sizes: []
  },
  {
    name: "Casque de taekwondo Star bleu",
    category: "Taekwondo",
    price: "150 DH",
    description: "Protection de la tête avec sangle sous le menton.",
    image: "c.jpeg",
    sizes: ["S", "M", "L"]
  },
  {
    name: "Casque de taekwondo Star rouge",
    category: "Taekwondo",
    price: "150 DH",
    description: "Protection de la tête avec sangle sous le menton.",
    image: "c1.jpeg",
    sizes: ["S", "M", "L"]
  },
  {
    name: "Protège-avant-bras et tibias Fafa",
    category: "Taekwondo",
    price: "150 DH",
    description: "Protections blanches à sangles élastiques.",
    image: "n.jpeg",
    sizes: ["S", "M", "L"]
  },
  {
    name: "Mitaines et protège-pieds taekwondo",
    category: "Taekwondo",
    price: "150 DH",
    description: "Protections pour les mains et les pieds.",
    image: "n2.jpeg",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    name: "Lunettes de natation",
    category: "Natation",
    price: "À partir de 90 DH",
    description: "Lunettes confortables pour tes séances en piscine.",
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=700&q=80",
    sizes: ["Enfant", "Adulte", "Taille unique"]
  },
  {
    name: "Haltères fitness",
    category: "Musculation",
    price: "À partir de 150 DH",
    description: "Accessoires pratiques pour renforcer tes muscles.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=80",
    sizes: ["2 kg", "4 kg", "5 kg", "8 kg", "10 kg"]
  },
  {
    name: "Accessoires bowling",
    category: "Bowling",
    price: "Nous contacter",
    description: "Accessoires pour compléter ton équipement de bowling.",
    image: "pm.jpg",
    sizes: []
  },
  {
    name: "Ballon de fitness",
    category: "Musculation",
    price: "À partir de 110 DH",
    description: "Un accessoire polyvalent pour tes exercices.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=80",
    sizes: ["55 cm", "65 cm", "75 cm"]
  }
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("productSearch");

let activeCategory = "Tous";
let cart = [];

/* OUTILS */
function makeWhatsAppLink(message) {
  const number = WHATSAPP_NUMBER.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function getProductPrice(product) {
  const match = product.price.match(/[\d.]+/);
  return match ? Number(match[0]) : null;
}

function formatPrice(value) {
  return `${value.toLocaleString("fr-FR")} DH`;
}

/* CRÉER L'INTERFACE DU PANIER SANS MODIFIER HTML */
function createCartInterface() {
  const navWrap = document.querySelector(".nav-wrap");

  if (!navWrap || document.getElementById("cartToggle")) return;

  const cartButton = document.createElement("button");
  cartButton.id = "cartToggle";
  cartButton.className = "cart-toggle";
  cartButton.type = "button";
  cartButton.innerHTML = `
    <span class="cart-icon">🛒</span>
    <span class="cart-label">Panier</span>
    <span class="cart-count" id="cartCount">0</span>
  `;

  const navCta = navWrap.querySelector(".nav-cta");
  if (navCta) {
    navWrap.insertBefore(cartButton, navCta);
  } else {
    navWrap.appendChild(cartButton);
  }

  const overlay = document.createElement("div");
  overlay.className = "cart-overlay";
  overlay.id = "cartOverlay";

  overlay.innerHTML = `
    <aside class="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cartTitle">
      <div class="cart-header">
        <div>
          <span class="cart-eyebrow">FAST-SPORTS</span>
          <h2 id="cartTitle">Mon panier <span id="cartHeaderCount">(0)</span></h2>
        </div>
        <button type="button" class="cart-close" id="cartClose" aria-label="Fermer le panier">×</button>
      </div>

      <div class="cart-items" id="cartItems"></div>

      <div class="cart-footer">
        <div class="cart-total-row">
          <span>Total estimé</span>
          <strong id="cartTotal">0 DH</strong>
        </div>
        <p class="cart-note">Le prix définitif et la disponibilité seront confirmés sur WhatsApp.</p>
        <button type="button" class="cart-checkout" id="cartCheckout">
          Commander sur WhatsApp ↗
        </button>
        <button type="button" class="cart-clear" id="cartClear">Vider le panier</button>
      </div>
    </aside>
  `;

  document.body.appendChild(overlay);

  document.getElementById("cartToggle").addEventListener("click", openCart);
  document.getElementById("cartClose").addEventListener("click", closeCart);

  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeCart();
  });

  document.getElementById("cartItems").addEventListener("click", handleCartActions);

  document.getElementById("cartCheckout").addEventListener("click", checkoutCart);
  document.getElementById("cartClear").addEventListener("click", clearCart);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeCart();
  });

  updateCart();
}

/* AFFICHER LES PRODUITS */
function renderProducts() {
  const term = searchInput.value.trim().toLocaleLowerCase("fr");

  const filtered = products.filter(product => {
    const categoryMatch =
      activeCategory === "Tous" ||
      product.category === activeCategory;

    const textMatch =
      `${product.name} ${product.category} ${product.description}`
        .toLocaleLowerCase("fr")
        .includes(term);

    return categoryMatch && textMatch;
  });

  if (!filtered.length) {
    productGrid.innerHTML = `
      <div class="empty-state">
        Aucun produit trouvé. Essaie une autre recherche.
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filtered.map((product, index) => {
    const productIndex = products.indexOf(product);

    return `
      <article class="product-card"
        style="animation:cardIn .45s ${index * 55}ms both">

        <div class="product-image">
          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
          >
          <span class="product-category">${product.category}</span>
        </div>

        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${product.description}</p>

          ${
            product.sizes && product.sizes.length
              ? `
                <div class="size-selector">
                  <label for="size-${productIndex}">Choisir la taille</label>
                  <select id="size-${productIndex}" class="product-size">
                    <option value="">Sélectionner une taille</option>
                    ${product.sizes.map(size =>
                      `<option value="${size}">${size}</option>`
                    ).join("")}
                  </select>
                </div>
              `
              : `
                <div class="size-selector">
                  <label>Article sans taille</label>
                  <div class="no-size">Taille unique / accessoire</div>
                </div>
              `
          }

          <div class="product-bottom">
            <span class="product-price">${product.price}</span>
            <button
              class="order-btn"
              type="button"
              data-add-cart="${productIndex}"
            >
              + Ajouter
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/* AJOUTER AU PANIER */
function addToCart(productIndex) {
  const product = products[productIndex];
  if (!product) return;

  let selectedSize = "";

  if (product.sizes && product.sizes.length > 0) {
    const sizeSelect = document.getElementById(`size-${productIndex}`);

    if (!sizeSelect || !sizeSelect.value) {
      if (sizeSelect) {
        sizeSelect.style.borderColor = "#f97316";
        sizeSelect.focus();
      }

      alert("Veuillez choisir une taille avant d'ajouter ce produit au panier.");
      return;
    }

    selectedSize = sizeSelect.value;
  }

  const existingItem = cart.find(item =>
    item.productIndex === productIndex &&
    item.size === selectedSize
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      productIndex,
      size: selectedSize,
      quantity: 1
    });
  }

  updateCart();
  openCart();
}

/* ACTIONS SUR LES CARTES PRODUITS */
productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add-cart]");
  if (!button) return;

  addToCart(Number(button.dataset.addCart));
});

/* FILTRER LES PRODUITS */
document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  activeCategory = button.dataset.filter;

  document.querySelectorAll(".filter-btn").forEach(filterButton => {
    filterButton.classList.toggle(
      "active",
      filterButton === button
    );
  });

  renderProducts();
});

/* RECHERCHE */
searchInput.addEventListener("input", renderProducts);

/* CATÉGORIES DEPUIS LA PAGE D'ACCUEIL */
document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    activeCategory = link.dataset.categoryLink;

    document.querySelectorAll(".filter-btn").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.filter === activeCategory
      );
    });

    renderProducts();
  });
});

/* OUVRIR ET FERMER LE PANIER */
function openCart() {
  const overlay = document.getElementById("cartOverlay");
  if (!overlay) return;

  overlay.classList.add("active");
  document.body.classList.add("cart-open");
}

function closeCart() {
  const overlay = document.getElementById("cartOverlay");
  if (!overlay) return;

  overlay.classList.remove("active");
  document.body.classList.remove("cart-open");
}

/* METTRE À JOUR LE PANIER */
function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  const countElement = document.getElementById("cartCount");
  const headerCount = document.getElementById("cartHeaderCount");

  if (countElement) countElement.textContent = count;
  if (headerCount) headerCount.textContent = `(${count})`;

  const itemsContainer = document.getElementById("cartItems");
  if (!itemsContainer) return;

  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="cart-empty">
        <span>🛒</span>
        <h3>Ton panier est vide</h3>
        <p>Ajoute des produits pour préparer ta commande.</p>
        <button type="button" id="continueShopping">Découvrir les produits</button>
      </div>
    `;

    const continueButton = document.getElementById("continueShopping");
    if (continueButton) {
      continueButton.addEventListener("click", () => {
        closeCart();
        document.getElementById("produits").scrollIntoView({ behavior: "smooth" });
      });
    }
  } else {
    itemsContainer.innerHTML = cart.map((item, index) => {
      const product = products[item.productIndex];

      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}">
          <div class="cart-item-info">
            <h3>${product.name}</h3>
            <p>${item.size ? `Taille : ${item.size}` : "Sans taille"}</p>
            <strong>${product.price}</strong>

            <div class="cart-item-controls">
              <button type="button" data-cart-action="minus" data-index="${index}" aria-label="Diminuer">−</button>
              <span>${item.quantity}</span>
              <button type="button" data-cart-action="plus" data-index="${index}" aria-label="Augmenter">+</button>
              <button type="button" class="cart-remove" data-cart-action="remove" data-index="${index}">Supprimer</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  const total = cart.reduce((sum, item) => {
    const price = getProductPrice(products[item.productIndex]);
    return sum + (price === null ? 0 : price * item.quantity);
  }, 0);

  const hasUnknownPrice = cart.some(item =>
    getProductPrice(products[item.productIndex]) === null
  );

  const totalElement = document.getElementById("cartTotal");
  if (totalElement) {
    totalElement.textContent = hasUnknownPrice
      ? `${formatPrice(total)} + articles à confirmer`
      : formatPrice(total);
  }

  const checkoutButton = document.getElementById("cartCheckout");
  const clearButton = document.getElementById("cartClear");

  if (checkoutButton) checkoutButton.disabled = cart.length === 0;
  if (clearButton) clearButton.disabled = cart.length === 0;
}

/* MODIFIER LES QUANTITÉS ET SUPPRIMER */
function handleCartActions(event) {
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;

  const index = Number(button.dataset.index);
  const action = button.dataset.cartAction;
  const item = cart[index];

  if (!item) return;

  if (action === "plus") {
    item.quantity += 1;
  }

  if (action === "minus") {
    item.quantity -= 1;

    if (item.quantity <= 0) {
      cart.splice(index, 1);
    }
  }

  if (action === "remove") {
    cart.splice(index, 1);
  }

  updateCart();
}

/* VIDER LE PANIER */
function clearCart() {
  if (!cart.length) return;

  if (confirm("Veux-tu vraiment vider ton panier ?")) {
    cart = [];
    updateCart();
  }
}

/* ENVOYER LA COMMANDE COMPLÈTE SUR WHATSAPP */
function checkoutCart() {
  if (!cart.length) return;

  let total = 0;
  let hasUnknownPrice = false;

  let message = "Bonjour FAST-SPORTS ! Je souhaite commander les articles suivants :\n\n";

  cart.forEach((item, index) => {
    const product = products[item.productIndex];
    const price = getProductPrice(product);

    message += `${index + 1}. ${product.name}\n`;
    message += `Catégorie : ${product.category}\n`;

    if (item.size) {
      message += `Taille : ${item.size}\n`;
    }

    message += `Quantité : ${item.quantity}\n`;
    message += `Prix indiqué : ${product.price}\n\n`;

    if (price === null) {
      hasUnknownPrice = true;
    } else {
      total += price * item.quantity;
    }
  });

  message += `Total estimé : ${formatPrice(total)}`;

  if (hasUnknownPrice) {
    message += " + articles dont le prix reste à confirmer";
  }

  message += "\n\nMerci de confirmer la disponibilité et le prix final.";

  window.open(
    makeWhatsAppLink(message),
    "_blank",
    "noopener,noreferrer"
  );
}

/* WHATSAPP GÉNÉRAL */
document.querySelectorAll("[data-whatsapp-general]").forEach(link => {
  link.href = makeWhatsAppLink(
    "Bonjour FAST-SPORTS ! Je souhaite avoir des informations sur vos produits."
  );

  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

/* MENU MOBILE */
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

/* ANNÉE AUTOMATIQUE */
document.getElementById("year").textContent =
  new Date().getFullYear();

/* ANIMATIONS AU DÉFILEMENT */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

/* ANIMATION DES CARTES */
const cardAnimation = document.createElement("style");
cardAnimation.textContent = `
  @keyframes cardIn {
    from { opacity: 0; transform: translateY(15px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(cardAnimation);

/* INITIALISATION */
createCartInterface();
renderProducts();
