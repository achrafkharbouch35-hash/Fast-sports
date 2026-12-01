
/*
  FAST-SPORTS — PERSONNALISATION

  WhatsApp : 212631974574
  Format : indicatif du pays + numéro, sans + ni espaces.
*/

const WHATSAPP_NUMBER = "212631974574";

const products = [
  {
    name: "Dobok Taekwondo",
    category: "Taekwondo",
    price: "À partir de 250 DH",
    description: "Tenue de taekwondo pour entraînement et pratique.",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=700&q=80",
    sizes: ["110 cm", "120 cm", "130 cm", "140 cm", "150 cm", "160 cm", "170 cm", "180 cm", "190 cm"]
  },
  {
    name: "Gants de kickboxing",
    category: "Kickboxing",
    price: "À partir de 180 DH",
    description: "Gants conçus pour les séances de frappe.",
    image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=700&q=80",
    sizes: ["8 oz", "10 oz", "12 oz", "14 oz", "16 oz"]
  },
  {
    name: "Ballon de football",
    category: "Football",
    price: "À partir de 120 DH",
    description: "Ballon pour les entraînements et les matchs.",
    image: "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?auto=format&fit=crop&w=700&q=80",
    sizes: ["Taille 3", "Taille 4", "Taille 5"]
  },
  {
    name: "Lunettes de natation",
    category: "Natation",
    price: "À partir de 90 DH",
    description: "Lunettes confortables pour tes séances en piscine.",
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=700&q=80",
    sizes: ["Taille unique"]
  },
  {
    name: "Haltères fitness",
    category: "Musculation",
    price: "À partir de 150 DH",
    description: "Accessoires pratiques pour renforcer tes muscles.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=80",
    sizes: ["2 kg", "3 kg", "5 kg", "7,5 kg", "10 kg"]
  },
  {
    name: "Accessoires bowling",
    category: "Bowling",
    price: "Nous contacter",
    description: "Accessoires pour compléter ton équipement de bowling.",
    image: "pm.jpeg",
    sizes: []
  },
  {
    name: "Protège-tibias",
    category: "Kickboxing",
    price: "À partir de 220 DH",
    description: "Protection pour tes entraînements de combat.",
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=700&q=80",
    sizes: ["S", "M", "L", "XL"]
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

/* CRÉER UN LIEN WHATSAPP */
function makeWhatsAppLink(message) {
  const number = WHATSAPP_NUMBER.replace(/\D/g, "");

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/* COMMANDER UN PRODUIT */
function orderProduct(product, selectedSize) {
  const sizeText = selectedSize
    ? `Taille / option : ${selectedSize}`
    : "Taille : non applicable";

  const message =
    `Bonjour FAST-SPORTS ! Je souhaite commander :\n\n` +
    `Produit : ${product.name}\n` +
    `Catégorie : ${product.category}\n` +
    `${sizeText}\n` +
    `Prix : ${product.price}\n\n` +
    `Merci de me confirmer la disponibilité.`;

  window.open(
    makeWhatsAppLink(message),
    "_blank",
    "noopener,noreferrer"
  );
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

    const sizeSelector = product.sizes && product.sizes.length > 0
      ? `
        <div class="size-selector">
          <label for="size-${productIndex}">Choisir la taille</label>

          <select
            id="size-${productIndex}"
            class="product-size"
            aria-label="Choisir la taille de ${product.name}"
          >
            <option value="">Sélectionner une taille</option>

            ${product.sizes.map(size =>
              `<option value="${size}">${size}</option>`
            ).join("")}
          </select>
        </div>
      `
      : "";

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

          ${sizeSelector}

          <div class="product-bottom">
            <span class="product-price">${product.price}</span>

            <button
              class="order-btn"
              type="button"
              data-order="${productIndex}"
            >
              Commander ↗
            </button>
          </div>
        </div>

      </article>
    `;
  }).join("");
}

/* FILTRER LES PRODUITS PAR CATÉGORIE */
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

/* BOUTONS COMMANDER */
productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-order]");

  if (!button) return;

  const index = Number(button.dataset.order);
  const product = products[index];

  if (!product) return;

  const sizeSelect = document.getElementById(`size-${index}`);
  const selectedSize = sizeSelect ? sizeSelect.value : "";

  if (product.sizes && product.sizes.length > 0 && !selectedSize) {
    sizeSelect.style.borderColor = "#f97316";
    sizeSelect.focus();

    alert("Veuillez choisir une taille avant de commander.");
    return;
  }

  orderProduct(product, selectedSize);
});

/* RECHERCHE */
searchInput.addEventListener("input", renderProducts);

/* CLIQUER SUR UNE CATÉGORIE DEPUIS LA PAGE D'ACCUEIL */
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

/* BOUTONS WHATSAPP GÉNÉRAUX */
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

/* FERMER LE MENU APRÈS UN CLIC */
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

/* ANNÉE AUTOMATIQUE DANS LE FOOTER */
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

/* CHARGEMENT INITIAL */
renderProducts();
