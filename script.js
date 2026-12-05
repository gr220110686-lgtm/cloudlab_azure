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
  { id: 19, name: "Adobada de pollo para tacos", category: "Guisados", note: "Listo para servir", image: "img/productos/adobada.png" },
  { id: 20, name: "Albóndigas de pollo", category: "Guisados", note: "Guisado casero", image: "img/productos/albondigas.png" },
  { id: 21, name: "Sopa de arroz blanca y roja", category: "Guisados", note: "", image: "img/productos/arroz.png" },
  { id: 22, name: "Frijoles de la olla y guisados", category: "Guisados", note: "", image: "img/productos/frijoles.png" },

  // Semillas y Granos
  { id: 44, name: "Maiz precocido", category: "Semillas y Granos", note: "", image: "img/productos/maiz.jpg" },
  { id: 23, name: "Frijol Peruano Higuera", category: "Semillas y Granos", note: "", image: "img/productos/peruano.jpg" },
  { id: 24, name: "Frijol Peruano Bola", category: "Semillas y Granos", note: "", image: "img/productos/peruanobola.jpg" },
  { id: 25, name: "Frijol Chicharito", category: "Semillas y Granos", note: "" },
  { id: 26, name: "Frijol Azufrado", category: "Semillas y Granos", note: "" },
  { id: 27, name: "Frijol Texano", category: "Semillas y Granos", note: "", image: "img/productos/tejano.jpg" },
  { id: 28, name: "Frijol Bayo Berrendo", category: "Semillas y Granos", note: "", image: "img/productos/bayo.jpg" },
  { id: 29, name: "Lentejas", category: "Semillas y Granos", note: "" },
  { id: 30, name: "Flor de Jamaica", category: "Semillas y Granos", note: "", image: "img/productos/jamaica.jpg" },
  { id: 31, name: "Chile Seco Yahualica", category: "Semillas y Granos", note: "", image: "img/productos/yahualica.jpg" },
  { id: 32, name: "Chile Seco Japonés", category: "Semillas y Granos", note: "" },
  { id: 33, name: "Chile Nopalero", category: "Semillas y Granos", note: "" },
  { id: 34, name: "Chile Chilaca", category: "Semillas y Granos", note: "" },
  { id: 35, name: "Chile Guajón", category: "Semillas y Granos", note: "" },
  { id: 36, name: "Chile Pasilla Ancho", category: "Semillas y Granos", note: "" },
  { id: 37, name: "Chile Pasilla Largo", category: "Semillas y Granos", note: "" },
  { id: 38, name: "Chile Pasilla Corita", category: "Semillas y Granos", note: "" },

  // Aderezos y Salsas
  { id: 39, name: "Blanca Piquín Limón", category: "Aderezos y Salsas", note: "Presentaciones: 220 g y 445 g", image: "img/productos/piquinlimon.jpg" },
  { id: 40, name: "Mango Habanero", category: "Aderezos y Salsas", note: "Presentaciones: 291 g, 570 g y 4.3 kg", image: "img/productos/mango.jpg" },
  { id: 41, name: "Ranch Extra Cremoso", category: "Aderezos y Salsas", note: "Presentaciones: 242 g, 460 g y 3.4 Kg", image: "img/productos/ranch.jpg" },
  { id: 42, name: "Tamarindo Habanero", category: "Aderezos y Salsas", note: "Presentación: 270 g y 4.05 Kg", image: "img/productos/tamarindohabanero.jpg" },
  { id: 43, name: "Hot BBQ", category: "Aderezos y Salsas", note: "Presentación: 580 g y 4.4 Kg", image: "img/productos/hotbbq.jpg" },
  { id: 44, name: "Ranch Habanero", category: "Aderezos y Salsas", note: "Presentación: 235 g", image: "img/productos/ranchhabanero.jpg" },
  { id: 45, name: "Buffalo", category: "Aderezos y Salsas", note: "Presentación: 500 g", image: "img/productos/buffalo.jpg" },
  { id: 46, name: "Lemon Pepper", category: "Aderezos y Salsas", note: "Presentación: 490 g y 3.7 Kg", image: "img/productos/lemon.jpg" },
  { id: 43, name: "Smoky BBQ", category: "Aderezos y Salsas", note: "Presentación: 265 g", image: "img/productos/smoky.jpg" }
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