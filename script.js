const BUSINESS_INFO = {
  name: "Pollería Doña Celia",
  whatsappNumber: "5213211036780", // WhatsApp: 321-103 6780
  defaultMessage: "Hola, me gustaría pedir información sobre Pollería Doña Celia."
};

const CATEGORIES = [
  "Todos",
  "Pollería",
  "Para Freír",
  "Guisados",
  "Abarrotes y Más"
];

const PRODUCTS = [
  // Pollería
  { id: 1, name: "Pollo lavado", category: "Pollería", note: "Fresco del día" },
  { id: 2, name: "Pollo entero", category: "Pollería", note: "Servicio a domicilio disponible" },
  { id: 3, name: "Pollo en piezas", category: "Pollería", note: "Cortado al gusto" },
  { id: 4, name: "Pierna y muslo", category: "Pollería", note: "Corte fresco" },
  { id: 5, name: "Pechuga natural", category: "Pollería", note: "Corte fresco" },
  { id: 6, name: "Molida", category: "Pollería", note: "Preparación al momento" },

  // Para Freír
  { id: 7, name: "Alas naturales", category: "Para Freír", note: "Listas para freír" },
  { id: 8, name: "Alas adobadas", category: "Para Freír", note: "Sazonadas con adobo" },
  { id: 9, name: "Pechuga empanizada", category: "Para Freír", note: "Lista para freír" },
  { id: 10, name: "Pollo tipo KFC", category: "Para Freír", note: "Crujiente y sazonado" },
  { id: 11, name: "Nugget", category: "Para Freír", note: "Ideal para chicos y grandes" },
  { id: 12, name: "Tender", category: "Para Freír", note: "Tiras de pollo para freír" },
  { id: 13, name: "Boneless", category: "Para Freír", note: "Sin hueso, listos para freír" },
  { id: 14, name: "Pechuga rellena o Cordon Blue", category: "Para Freír", note: "Especialidad para freír" },
  { id: 15, name: "Papas de gajo", category: "Para Freír", note: "Corte gajo" },
  { id: 16, name: "Papa lisa", category: "Para Freír", note: "Corte liso" },
  { id: 17, name: "Papa ondulada", category: "Para Freír", note: "Corte ondulado" },
  { id: 18, name: "Dedos de queso", category: "Para Freír", note: "Listos para freír" },
  { id: 19, name: "Flautas", category: "Para Freír", note: "Listas para freír" },
  { id: 20, name: "Nuggets - Bongles", category: "Para Freír", note: "Presentación para freír" },

  // Guisados
  { id: 21, name: "Adobada de pollo para tacos", category: "Guisados", note: "Guisado listo para servir" },
  { id: 22, name: "Albóndigas de pollo", category: "Guisados", note: "Guisado casero" },
  { id: 23, name: "Sopa de arroz blanca y roja", category: "Guisados", note: "Arroz blanco o rojo" },
  { id: 24, name: "Frijoles de la olla y guisados", category: "Guisados", note: "Frijoles y guisados del día" },

  // Abarrotes y Más
  { id: 25, name: "Baterías de Cocina", category: "Abarrotes y Más", note: "Ollas y sartenes" },
  { id: 26, name: "Abarrotes, Fruta y Verdura Fresca", category: "Abarrotes y Más", note: "Surtimiento diario" }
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

    const message = `Hola ${BUSINESS_INFO.name}, me gustaría pedir información sobre: ${product.name} (${product.category}).`;
    const waUrl = buildWhatsAppUrl(message);

    card.innerHTML = `
      <div>
        <span class="product-category">${product.category}</span>
        <h2 class="product-name">${product.name}</h2>
        ${product.note ? `<p class="product-note">${product.note}</p>` : ""}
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