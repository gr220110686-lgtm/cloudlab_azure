const BUSINESS_INFO = {
  name: "Pollería Doña Celia",
  whatsappNumber: "523211036780",
  defaultMessage: "Hola, me gustaría pedir información sobre sus productos."
};

const CATEGORIES = [
  "Todos",
  "Pollería",
  "Para Freír",
  "Guisados",
  "Semillas y Granos",
  "Aderezos y Salsas"
];

const PRODUCTS = [
  // Pollería
  { id: 1, name: "Pollo entero", category: "Pollería", note: "", image: "img/productos/pollo.png" },
  { id: 2, name: "Menudencia", category: "Pollería", note: "", image: "img/productos/menudencia.jpeg" },
  { id: 3, name: "Pollo en piezas", category: "Pollería", note: "Cortado al gusto", image: "img/productos/piezas.png" },
  { id: 4, name: "Pierna y muslo", category: "Pollería", note: "", image: "img/productos/piernamuslo.png" },
  { id: 5, name: "Pechuga natural", category: "Pollería", note: "", image: "img/productos/pechugacruda.png" },
  { id: 6, name: "Molida", category: "Pollería", note: "Preparación al momento", image: "img/productos/molida.jpeg" },

  // Para Freír
  { id: 7, name: "Alas naturales", category: "Para Freír", note: "", image: "img/productos/alitas.png" },
  { id: 8, name: "Alas adobadas", category: "Para Freír", note: "Sazonadas con adobo", image: "img/productos/alitasado.png" },
  { id: 9, name: "Pechuga empanizada", category: "Para Freír", note: "", image: "img/productos/pechuga.png" },
  { id: 10, name: "Pollo tipo KFC", category: "Para Freír", note: "Crujiente y sazonado", image: "img/productos/kfc.png" },
  { id: 11, name: "Nuggets - Bongles", category: "Para Freír", note: "", image: "img/productos/nuggets.jpg" },
  { id: 12, name: "Tender", category: "Para Freír", note: "Tiras de pollo", image: "img/productos/tenders.png" },
  { id: 13, name: "Pechuga rellena o Cordon Blue", category: "Para Freír", note: "", image: "img/productos/pechugarellena.png" },
  { id: 14, name: "Papas de gajo", category: "Para Freír", note: "", image: "img/productos/papagajo.png" },
  { id: 15, name: "Papa lisa", category: "Para Freír", note: "", image: "img/productos/lisa.png" },
  { id: 16, name: "Papa ondulada", category: "Para Freír", note: "", image: "img/productos/ondulada.png" },
  { id: 17, name: "Dedos de queso", category: "Para Freír", note: "", image: "img/productos/dedosqueso.jpg" },
  { id: 18, name: "Flautas", category: "Para Freír", note: "", image: "img/productos/flautas.png" },

  // Guisados
  { id: 19, name: "Adobada de pollo para tacos", category: "Guisados", note: "Listo para servir" },
  { id: 20, name: "Albóndigas de pollo", category: "Guisados", note: "Guisado casero", image: "img/productos/albondigas.png" },
  { id: 21, name: "Sopa de arroz blanca y roja", category: "Guisados", note: "" },
  { id: 22, name: "Frijoles de la olla y guisados", category: "Guisados", note: "Guisados del día" },

  // Aderezos y Salsas
  { id: 23, name: "Ranch", category: "Aderezos y Salsas", note: "", image: "img/productos/ranch.png" },
  { id: 24, name: "Mango Habanero", category: "Aderezos y Salsas", note: "", image: "img/productos/mango.png" },
  { id: 25, name: "BBQ", category: "Aderezos y Salsas", note: "", image: "img/productos/bbq.png" },
  { id: 26, name: "Lemon Pepper", category: "Aderezos y Salsas", note: "", image: "img/productos/limon.png" }
];

let activeCategory = "Todos";
let searchQuery = "";

const filtersContainer = document.getElementById("category-filters");
const gridContainer = document.getElementById("catalog-grid");
const searchInput = document.getElementById("search-input");
const resultsCount = document.getElementById("results-count");
const headerWaBtn = document.getElementById("header-wa-btn");
const footerWaLink = document.getElementById("footer-wa-link");

function buildWhatsAppUrl(text) {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function renderFilters() {
  filtersContainer.innerHTML = "";
  CATEGORIES.forEach((category) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-btn ${category === activeCategory ? "active" : ""}`;
    btn.textContent = category;
    btn.setAttribute("aria-selected", String(category === activeCategory));
    btn.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderCatalog();
    });
    filtersContainer.appendChild(btn);
  });
}

function renderCatalog() {
  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filtered = PRODUCTS.filter((item) => {
    const matchesCategory = activeCategory === "Todos" || item.category === activeCategory;
    const matchesSearch =
      !normalizedSearch ||
      item.name.toLowerCase().includes(normalizedSearch) ||
      item.category.toLowerCase().includes(normalizedSearch) ||
      (item.note && item.note.toLowerCase().includes(normalizedSearch));
    return matchesCategory && matchesSearch;
  });

  resultsCount.textContent =
    filtered.length === 1
      ? "Mostrando 1 producto"
      : `Mostrando ${filtered.length} productos`;

  gridContainer.innerHTML = "";

  if (filtered.length === 0) {
    gridContainer.innerHTML = `
      <div class="empty-state">
        No encontramos productos que coincidan con tu búsqueda o categoría.
      </div>
    `;
    return;
  }

  filtered.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const message = `Hola, me gustaría pedir información sobre ${product.name}.`;
    const waUrl = buildWhatsAppUrl(message);

    card.innerHTML = `
      <div>
        ${product.image ? `<img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">` : ""}
        <div class="product-body">
          <span class="product-category">${product.category}</span>
          <h2 class="product-name">${product.name}</h2>
          ${product.note ? `<p class="product-note">${product.note}</p>` : ""}
        </div>
      </div>
      <div class="product-footer">
        <a class="btn btn-wa btn-card-wa" href="${waUrl}" target="_blank" rel="noopener">
          Pedir información
        </a>
      </div>
    `;

    gridContainer.appendChild(card);
  });
}

function init() {
  const generalWaUrl = buildWhatsAppUrl(BUSINESS_INFO.defaultMessage);
  headerWaBtn.href = generalWaUrl;
  footerWaLink.href = generalWaUrl;

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderCatalog();
  });

  renderFilters();
  renderCatalog();
}

init();
