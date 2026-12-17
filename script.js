const BUSINESS_INFO = {
  name: "Pollería Doña Celia",
  whatsappNumber: "523211036780",
  defaultMessage: "Hola, me gustaría pedir información sobre sus productos."
};

const DEPARTMENTS = [
  { id: "polleria", label: "Pollería y Guisados" },
  { id: "frescos", label: "Semillas, Frutas y Verduras" },
  { id: "ollas", label: "Ollas y Cocina (Próximamente)", disabled: true }
];

const CATEGORIES_BY_DEPT = {
  polleria: ["Todos", "Pollería", "Para Freír", "Guisados", "Aderezos y Salsas"],
  frescos: ["Todos", "Semillas y Granos", "Frutas y Verduras"],
  ollas: ["Todos"]
};

const PRODUCTS = [
  // Pollería
  { id: 1, name: "Pollo entero", department: "polleria", category: "Pollería", note: "", image: "img/productos/pollo.png" },
  { id: 2, name: "Menudencia", department: "polleria", category: "Pollería", note: "", image: "img/productos/menudencia.jpeg" },
  { id: 3, name: "Pollo en piezas", department: "polleria", category: "Pollería", note: "Cortado al gusto", image: "img/productos/piezas.png" },
  { id: 4, name: "Pierna y muslo", department: "polleria", category: "Pollería", note: "", image: "img/productos/piernamuslo.png" },
  { id: 5, name: "Pechuga natural", department: "polleria", category: "Pollería", note: "", image: "img/productos/pechugacruda.png" },
  { id: 6, name: "Molida", department: "polleria", category: "Pollería", note: "Preparación al momento", image: "img/productos/molida.jpeg" },

  // Para Freír
  { id: 7, name: "Alas naturales", department: "polleria", category: "Para Freír", note: "", image: "img/productos/alitas.png" },
  { id: 8, name: "Alas adobadas", department: "polleria", category: "Para Freír", note: "Sazonadas con adobo", image: "img/productos/alitasado.png" },
  { id: 9, name: "Pechuga empanizada", department: "polleria", category: "Para Freír", note: "", image: "img/productos/pechuga.png" },
  { id: 10, name: "Pollo tipo KFC", department: "polleria", category: "Para Freír", note: "Crujiente y sazonado", image: "img/productos/kfc.png" },
  { id: 11, name: "Nuggets - Bongles", department: "polleria", category: "Para Freír", note: "", image: "img/productos/nuggets.jpg" },
  { id: 12, name: "Tender", department: "polleria", category: "Para Freír", note: "Tiras de pollo", image: "img/productos/tenders.png" },
  { id: 13, name: "Pechuga rellena o Cordon Blue", department: "polleria", category: "Para Freír", note: "", image: "img/productos/pechugarellena.png" },
  { id: 14, name: "Papas de gajo", department: "polleria", category: "Para Freír", note: "", image: "img/productos/papagajo.png" },
  { id: 15, name: "Papa lisa", department: "polleria", category: "Para Freír", note: "", image: "img/productos/lisa.png" },
  { id: 16, name: "Papa ondulada", department: "polleria", category: "Para Freír", note: "", image: "img/productos/ondulada.png" },
  { id: 17, name: "Dedos de queso", department: "polleria", category: "Para Freír", note: "", image: "img/productos/dedosqueso.jpg" },
  { id: 18, name: "Flautas", department: "polleria", category: "Para Freír", note: "", image: "img/productos/flautas.png" },

  // Guisados
  { id: 19, name: "Adobada de pollo para tacos", department: "polleria", category: "Guisados", note: "Listo para servir", image: "img/productos/Adobada.png" },
  { id: 20, name: "Albóndigas de pollo", department: "polleria", category: "Guisados", note: "Guisado casero", image: "img/productos/albondigas.png" },
  { id: 21, name: "Sopa de arroz blanca y roja", department: "polleria", category: "Guisados", note: "", image: "img/productos/arroz.png" },
  { id: 22, name: "Frijoles de la olla y guisados", department: "polleria", category: "Guisados", note: "", image: "img/productos/frijoles.png" },

  // Aderezos y Salsas (agrupadas por familia)
  { id: 23, name: "BBQ Clásica", department: "polleria", category: "Aderezos y Salsas", note: "Presentaciones: 265 g, 530 g y 4 kg", image: "img/productos/bbqclasica.jpg" },
  { id: 24, name: "Hot BBQ", department: "polleria", category: "Aderezos y Salsas", note: "Presentaciones: 580 g y 4.4 kg", image: "img/productos/hotbbq.jpg" },
  { id: 25, name: "Smoky BBQ", department: "polleria", category: "Aderezos y Salsas", note: "Presentación: 265 g", image: "img/productos/smoky.jpg" },
  { id: 26, name: "Ranch Extra Cremoso", department: "polleria", category: "Aderezos y Salsas", note: "Presentaciones: 242 g, 460 g y 3.4 kg", image: "img/productos/ranch.jpg" },
  { id: 27, name: "Ranch Habanero", department: "polleria", category: "Aderezos y Salsas", note: "Presentación: 235 g", image: "img/productos/ranchhabanero.jpg" },
  { id: 28, name: "Mango Habanero", department: "polleria", category: "Aderezos y Salsas", note: "Presentaciones: 291 g, 570 g y 4.3 kg", image: "img/productos/mango.jpg" },
  { id: 29, name: "Tamarindo Habanero", department: "polleria", category: "Aderezos y Salsas", note: "Presentaciones: 270 g y 4.05 kg", image: "img/productos/tamarindohabanero.jpg" },
  { id: 30, name: "Buffalo", department: "polleria", category: "Aderezos y Salsas", note: "Presentación: 500 g", image: "img/productos/buffalo.jpg" },
  { id: 31, name: "Lemon Pepper", department: "polleria", category: "Aderezos y Salsas", note: "Presentaciones: 490 g y 3.7 kg", image: "img/productos/lemon.jpg" },
  { id: 32, name: "Blanca Piquín Limón", department: "polleria", category: "Aderezos y Salsas", note: "Presentaciones: 220 g y 445 g", image: "img/productos/piquinlimon.jpg" },

  // Semillas y Granos
  { id: 33, name: "Maíz precocido", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/maiz.jpg" },
  { id: 34, name: "Frijol Peruano Higuera", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/peruano.jpg" },
  { id: 35, name: "Frijol Peruano Bola", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/peruanobola.jpg" },
  //{ id: 36, name: "Frijol Chicharito", department: "frescos", category: "Semillas y Granos", note: "" },
  //{ id: 37, name: "Frijol Azufrado", department: "frescos", category: "Semillas y Granos", note: "" },
  { id: 38, name: "Frijol Texano", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/tejano.jpg" },
  { id: 39, name: "Frijol Bayo Berrendo", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/bayo.jpg" },
  { id: 40, name: "Lentejas", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/lenteja.jpg" },
  { id: 41, name: "Garbanzo", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/Garbanzo.jpg" },
  { id: 42, name: "Flor de Jamaica", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/jamaica.jpg" },
  { id: 43, name: "Chile Seco Yahualica", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/yahualica.jpg" },
  { id: 44, name: "Chile Japonés", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/ChileJapones.jpg" },
  { id: 45, name: "Chile Nopalero", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/ChileNopalero.jpg" },
  { id: 46, name: "Chile Chilaca", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/ChileChilaca.jpg" },
  { id: 47, name: "Chile Guajillo", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/guajillo.jpg" },
  { id: 48, name: "Chile Pasilla Largo y Ancho", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/pasilla.jpg" },
  //{ id: 49, name: "Chile Pasilla Corita", department: "frescos", category: "Semillas y Granos", note: "" },
  { id: 50, name: "Chile Dorado", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/ChileDorado.jpg" },
  { id: 51, name: "Chile Poblano", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/ChilePoblano.jpg" },
  { id: 52, name: "Chile Cascabel", department: "frescos", category: "Semillas y Granos", note: "", image: "img/productos/ChileCascabel.jpg" },

  // Frutas y Verduras
  { id: 53, name: "Jitomate Saladet", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Jitomate.jpg" },
  { id: 54, name: "Tomate de cáscara", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Tomate.jpg" },
  { id: 55, name: "Papa", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Papa.jpg" },
  { id: 56, name: "Aguacate", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Aguacate.jpg" },
  { id: 57, name: "Ejote", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Ejote.jpg" },
  { id: 58, name: "Chícharos", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Chicharos.jpg" },
  { id: 59, name: "Huevo", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Huevo.jpg" },
  { id: 60, name: "Rábano", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Rabano.jpg" },
  { id: 61, name: "Papaya", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Papaya.jpg" },
  { id: 62, name: "Limón", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Limon.jpg" },
  { id: 63, name: "Mandarina", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Mandarina.jpg" },
  { id: 64, name: "Naranja", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Naranja.jpg" },
  { id: 65, name: "Naranja sin semilla", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/NaranjaSinSemilla.jpg" },
  { id: 66, name: "Piña", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Pina.jpg" },
  { id: 67, name: "Tuna", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Tuna.jpg" },
  { id: 68, name: "Espinaca", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Espinaca.jpg" },
  { id: 69, name: "Lechuga", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Lechuga.jpg" },
  { id: 70, name: "Lechuga corazón", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/LechugaCorazon.jpg" },
  { id: 71, name: "Brócoli", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Brocoli.jpg" },
  { id: 72, name: "Coliflor", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Coliflor.jpg" },
  { id: 73, name: "Apio", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Apio.jpg" },
  { id: 74, name: "Calabaza", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Calabaza.jpg" },
  { id: 75, name: "Calabaza bola", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/CalabazaBola.jpg" },
  { id: 76, name: "Zanahoria", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Zanahoria.jpg" },
  { id: 77, name: "Cilantro", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Cilantro.jpg" },
  { id: 78, name: "Perejil", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Perejil.jpg" },
  { id: 79, name: "Yerbabuena", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Yerbabuena.jpg" },
  { id: 80, name: "Orégano", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Oregano.jpg" },
  { id: 81, name: "Uva verde", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/UvaVerde.jpg" },
  { id: 82, name: "Fresa", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Fresa.jpg" },
  { id: 83, name: "Plátano ratán", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/PlatanoRatan.jpg" },
  { id: 84, name: "Plátano manzano", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/PlatanoManzano.jpg" },
  { id: 85, name: "Plátano macho", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/PlatanoMacho.jpg" },
  { id: 86, name: "Plátano dominico", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/PlatanoDominico.jpg" },
  { id: 87, name: "Plátano pera", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/PlatanoPera.jpg" },
  { id: 88, name: "Pera", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Pera.jpg" },
  { id: 89, name: "Cebolla blanca", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/CebollaBlanca.jpg" },
  { id: 90, name: "Cebolla morada", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/CebollaMorada.jpg" },
  { id: 91, name: "Ajo", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Ajo.jpg" },
  { id: 92, name: "Cebolla cambray", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/CebollaCambray.jpg" },
  { id: 93, name: "Col", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Col.jpg" },
  { id: 94, name: "Manzana Gala", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/ManzanaGala.jpg" },
  { id: 95, name: "Manzana verde", department: "frescos", category: "Frutas y Verduras", note: "Verde o granny", image: "img/FrutasYVerduras/ManzanaVerde.jpg" },
  { id: 96, name: "Guayaba", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Guayaba.jpg" },
  { id: 97, name: "Guanábana", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Guanabana.jpg" },
  { id: 98, name: "Nance", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Nance.jpg" },
  { id: 99, name: "Maracuyá", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/Maracuya.jpg" },
  { id: 100, name: "Mango Ataúlfo", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/MangoAtaulfo.jpg" },
  { id: 101, name: "Mango indio", department: "frescos", category: "Frutas y Verduras", note: "", image: "img/FrutasYVerduras/MangoIndio.jpg" }
];

let activeDepartment = "polleria";
let activeCategory = "Todos";
let searchQuery = "";

const tabsContainer = document.getElementById("department-tabs");
const filtersContainer = document.getElementById("category-filters");
const gridContainer = document.getElementById("catalog-grid");
const searchInput = document.getElementById("search-input");
const resultsCount = document.getElementById("results-count");
const headerWaBtn = document.getElementById("header-wa-btn");
const footerWaLink = document.getElementById("footer-wa-link");

function buildWhatsAppUrl(text) {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function getAvailableCategories() {
  return CATEGORIES_BY_DEPT[activeDepartment] || ["Todos"];
}

function renderDepartments() {
  if (!tabsContainer) return;
  tabsContainer.innerHTML = "";

  DEPARTMENTS.forEach((dept) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `dept-tab ${dept.id === activeDepartment ? "active" : ""} ${dept.disabled ? "disabled" : ""}`;
    btn.textContent = dept.label;
    btn.disabled = Boolean(dept.disabled);
    btn.setAttribute("aria-selected", String(dept.id === activeDepartment));

    if (!dept.disabled) {
      btn.addEventListener("click", () => {
        activeDepartment = dept.id;
        const availableCats = getAvailableCategories();
        if (!availableCats.includes(activeCategory)) {
          activeCategory = "Todos";
        }
        renderDepartments();
        renderFilters();
        renderCatalog();
      });
    }

    tabsContainer.appendChild(btn);
  });
}

function renderFilters() {
  if (!filtersContainer) return;
  filtersContainer.innerHTML = "";

  const availableCategories = getAvailableCategories();
  if (!availableCategories.includes(activeCategory)) {
    activeCategory = "Todos";
  }

  availableCategories.forEach((category) => {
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
    const matchesDepartment = !item.department || item.department === activeDepartment;
    const matchesCategory = activeCategory === "Todos" || item.category === activeCategory;
    const matchesSearch =
      !normalizedSearch ||
      item.name.toLowerCase().includes(normalizedSearch) ||
      item.category.toLowerCase().includes(normalizedSearch) ||
      (item.note && item.note.toLowerCase().includes(normalizedSearch));
    return matchesDepartment && matchesCategory && matchesSearch;
  });

  resultsCount.textContent =
    filtered.length === 1
      ? "Mostrando 1 producto"
      : `Mostrando ${filtered.length} productos`;

  gridContainer.innerHTML = "";

  if (filtered.length === 0) {
    gridContainer.innerHTML = `
      <div class="empty-state">
        No encontramos productos que coincidan con tu búsqueda o categoría en este apartado.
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
  if (headerWaBtn) headerWaBtn.href = generalWaUrl;
  if (footerWaLink) footerWaLink.href = generalWaUrl;

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderCatalog();
    });
  }

  renderDepartments();
  renderFilters();
  renderCatalog();
}

init();