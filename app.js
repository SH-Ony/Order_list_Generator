
const BASE_PRODUCTS=[{"id": "seasoned-chicken", "name": "Seasoned Chicken", "category": "Meat & Protein", "unit": "canteen", "step": 1, "frequent": true}, {"id": "marinated-beef", "name": "Marinated Beef", "category": "Meat & Protein", "unit": "canteen", "step": 1, "frequent": true}, {"id": "ground-beef", "name": "Ground Beef", "category": "Meat & Protein", "unit": "kg", "step": 2.5, "frequent": true}, {"id": "veal-bacon", "name": "Veal Bacon", "category": "Meat & Protein", "unit": "box", "step": 1, "frequent": false}, {"id": "pepperoni", "name": "Pepperoni", "category": "Meat & Protein", "unit": "box", "step": 1, "frequent": true}, {"id": "chorizo", "name": "Chorizo", "category": "Meat & Protein", "unit": "box", "step": 1, "frequent": false}, {"id": "pastrami", "name": "Pastrami", "category": "Meat & Protein", "unit": "canteen", "step": 1, "frequent": false}, {"id": "turkey", "name": "Turkey", "category": "Meat & Protein", "unit": "canteen", "step": 1, "frequent": false}, {"id": "bresaola", "name": "Bresaola", "category": "Meat & Protein", "unit": "canteen", "step": 1, "frequent": false}, {"id": "meatballs", "name": "Meatballs", "category": "Meat & Protein", "unit": "box", "step": 1, "frequent": false}, {"id": "tuna", "name": "Tuna", "category": "Meat & Protein", "unit": "box", "step": 1, "frequent": false}, {"id": "falafel", "name": "Falafel", "category": "Meat & Protein", "unit": "box", "step": 1, "frequent": false}, {"id": "sausages", "name": "Sausages", "category": "Meat & Protein", "unit": "box", "step": 1, "frequent": false}, {"id": "shredded-mozzarella", "name": "Shredded Mozzarella", "category": "Cheese", "unit": "canteen", "step": 1, "frequent": true}, {"id": "fresh-mozzarella", "name": "Fresh Mozzarella", "category": "Cheese", "unit": "canteen", "step": 1, "frequent": false}, {"id": "gorgonzola", "name": "Gorgonzola", "category": "Cheese", "unit": "canteen", "step": 1, "frequent": false}, {"id": "cheddar", "name": "Cheddar", "category": "Cheese", "unit": "canteen", "step": 1, "frequent": false}, {"id": "gran-biraghi-cheese", "name": "Gran Biraghi Cheese", "category": "Cheese", "unit": "packet", "step": 1, "frequent": false}, {"id": "parmesan-grana", "name": "Parmesan / Grana", "category": "Cheese", "unit": "box", "step": 1, "frequent": false}, {"id": "iceberg-lettuce", "name": "Iceberg Lettuce", "category": "Vegetables & Salad", "unit": "box", "step": 1, "frequent": true}, {"id": "rocket-arugula", "name": "Rocket (Arugula)", "category": "Vegetables & Salad", "unit": "packet", "step": 1, "frequent": true}, {"id": "baby-spinach", "name": "Baby Spinach", "category": "Vegetables & Salad", "unit": "box", "step": 1, "frequent": false}, {"id": "mushrooms", "name": "Mushrooms", "category": "Vegetables & Salad", "unit": "canteen", "step": 1, "frequent": true}, {"id": "cherry-tomatoes", "name": "Cherry Tomatoes", "category": "Vegetables & Salad", "unit": "box", "step": 1, "frequent": true}, {"id": "green-bell-pepper", "name": "Green Bell Pepper", "category": "Vegetables & Salad", "unit": "canteen", "step": 0.5, "frequent": true}, {"id": "bell-pepper", "name": "Bell Pepper", "category": "Vegetables & Salad", "unit": "canteen", "step": 1, "frequent": false}, {"id": "jalape-os", "name": "Jalapeños", "category": "Vegetables & Salad", "unit": "box", "step": 1, "frequent": false}, {"id": "avocado", "name": "Avocado", "category": "Vegetables & Salad", "unit": "canteen", "step": 1, "frequent": true}, {"id": "pickles", "name": "Pickles", "category": "Vegetables & Salad", "unit": "box", "step": 1, "frequent": false}, {"id": "fresh-basil", "name": "Fresh Basil", "category": "Vegetables & Salad", "unit": "packet", "step": 1, "frequent": false}, {"id": "fresh-parsley", "name": "Fresh Parsley", "category": "Vegetables & Salad", "unit": "packet", "step": 1, "frequent": false}, {"id": "baby-corn", "name": "Baby Corn", "category": "Vegetables & Salad", "unit": "box", "step": 1, "frequent": false}, {"id": "olives", "name": "Olives", "category": "Vegetables & Salad", "unit": "box", "step": 1, "frequent": false}, {"id": "pineapple", "name": "Pineapple", "category": "Vegetables & Salad", "unit": "box", "step": 1, "frequent": false}, {"id": "baby-potatoes", "name": "Baby Potatoes", "category": "Vegetables & Salad", "unit": "box", "step": 1, "frequent": false}, {"id": "crispy-fried-onions", "name": "Crispy Fried Onions", "category": "Vegetables & Salad", "unit": "box", "step": 1, "frequent": false}, {"id": "onions", "name": "Onions", "category": "Vegetables & Salad", "unit": "canteen", "step": 1, "frequent": true}, {"id": "garlic", "name": "Garlic", "category": "Vegetables & Salad", "unit": "box", "step": 1, "frequent": false}, {"id": "pizza-dough", "name": "Pizza Dough", "category": "Dough, Bread & Pasta", "unit": "wagon", "step": 0.5, "frequent": true}, {"id": "mini-pizza-dough", "name": "Mini Pizza Dough", "category": "Dough, Bread & Pasta", "unit": "wagon", "step": 0.5, "frequent": false}, {"id": "sandwich-dough", "name": "Sandwich Dough", "category": "Dough, Bread & Pasta", "unit": "piece", "step": 1, "frequent": true}, {"id": "burger-buns", "name": "Burger Buns", "category": "Dough, Bread & Pasta", "unit": "box", "step": 1, "frequent": true}, {"id": "penne-pasta", "name": "Penne Pasta", "category": "Dough, Bread & Pasta", "unit": "box", "step": 1, "frequent": false}, {"id": "spaghetti", "name": "Spaghetti", "category": "Dough, Bread & Pasta", "unit": "box", "step": 1, "frequent": false}, {"id": "durum-flour", "name": "Durum Flour", "category": "Dough, Bread & Pasta", "unit": "bag", "step": 1, "frequent": false}, {"id": "yeast", "name": "Yeast", "category": "Dough, Bread & Pasta", "unit": "packet", "step": 1, "frequent": false}, {"id": "corn-flour", "name": "Corn Flour", "category": "Dough, Bread & Pasta", "unit": "bag", "step": 1, "frequent": false}, {"id": "whole-wheat-flour", "name": "Whole Wheat Flour", "category": "Dough, Bread & Pasta", "unit": "bag", "step": 1, "frequent": false}, {"id": "olive-oil", "name": "Olive Oil", "category": "Oils", "unit": "bottle", "step": 1, "frequent": false}, {"id": "frying-oil", "name": "Frying Oil", "category": "Oils", "unit": "bottle", "step": 1, "frequent": false}, {"id": "garlic-oil", "name": "Garlic Oil", "category": "Oils", "unit": "bottle", "step": 1, "frequent": false}, {"id": "truffle-oil", "name": "Truffle Oil", "category": "Oils", "unit": "bottle", "step": 1, "frequent": false}, {"id": "tomato-sauce", "name": "Tomato Sauce", "category": "Sauces & Dressings", "unit": "box", "step": 1, "frequent": true}, {"id": "mayonnaise", "name": "Mayonnaise", "category": "Sauces & Dressings", "unit": "bottle", "step": 1, "frequent": false}, {"id": "aioli", "name": "Aioli", "category": "Sauces & Dressings", "unit": "bottle", "step": 1, "frequent": true}, {"id": "basil-pesto", "name": "Basil Pesto", "category": "Sauces & Dressings", "unit": "bottle", "step": 1, "frequent": true}, {"id": "chili-mayonnaise", "name": "Chili Mayonnaise", "category": "Sauces & Dressings", "unit": "bottle", "step": 1, "frequent": false}, {"id": "chili-garlic-dressing", "name": "Chili Garlic Dressing", "category": "Sauces & Dressings", "unit": "bottle", "step": 1, "frequent": true}, {"id": "chili-sauce", "name": "Chili Sauce", "category": "Sauces & Dressings", "unit": "bottle", "step": 1, "frequent": false}, {"id": "ketchup", "name": "Ketchup", "category": "Sauces & Dressings", "unit": "bottle", "step": 1, "frequent": false}, {"id": "salad-mayonnaise", "name": "Salad Mayonnaise", "category": "Sauces & Dressings", "unit": "bottle", "step": 1, "frequent": false}, {"id": "remoulade", "name": "Remoulade", "category": "Sauces & Dressings", "unit": "bottle", "step": 1, "frequent": false}, {"id": "b-arnaise-sauce", "name": "Béarnaise Sauce", "category": "Sauces & Dressings", "unit": "bottle", "step": 1, "frequent": false}, {"id": "sour-cream", "name": "Sour Cream", "category": "Sauces & Dressings", "unit": "bottle", "step": 1, "frequent": false}, {"id": "sweet-mustard", "name": "Sweet Mustard", "category": "Sauces & Dressings", "unit": "bottle", "step": 1, "frequent": false}, {"id": "french-fries", "name": "French Fries", "category": "Frozen", "unit": "box", "step": 1, "frequent": true}, {"id": "potato-wedges", "name": "Potato Wedges", "category": "Frozen", "unit": "box", "step": 1, "frequent": false}, {"id": "hot-wings", "name": "Hot Wings", "category": "Frozen", "unit": "box", "step": 1, "frequent": false}, {"id": "chicken-nuggets", "name": "Chicken Nuggets", "category": "Frozen", "unit": "box", "step": 1, "frequent": false}, {"id": "fish-fillets", "name": "Fish Fillets", "category": "Frozen", "unit": "box", "step": 1, "frequent": false}, {"id": "mozzarella-sticks", "name": "Mozzarella Sticks", "category": "Frozen", "unit": "box", "step": 1, "frequent": false}, {"id": "chili-cheese-tops", "name": "Chili Cheese Tops", "category": "Frozen", "unit": "box", "step": 1, "frequent": false}, {"id": "onion-rings", "name": "Onion Rings", "category": "Frozen", "unit": "box", "step": 1, "frequent": false}, {"id": "oregano", "name": "Oregano", "category": "Spices", "unit": "packet", "step": 1, "frequent": false}, {"id": "rosemary", "name": "Rosemary", "category": "Spices", "unit": "packet", "step": 1, "frequent": false}, {"id": "chili-flakes", "name": "Chili Flakes", "category": "Spices", "unit": "packet", "step": 1, "frequent": false}, {"id": "salt", "name": "Salt", "category": "Spices", "unit": "bag", "step": 1, "frequent": false}, {"id": "sugar", "name": "Sugar", "category": "Spices", "unit": "bag", "step": 1, "frequent": false}, {"id": "dill", "name": "Dill", "category": "Spices", "unit": "packet", "step": 1, "frequent": false}, {"id": "eggs", "name": "Eggs", "category": "Chilled", "unit": "case", "step": 1, "frequent": false}, {"id": "heavy-cream", "name": "Heavy Cream", "category": "Chilled", "unit": "bottle", "step": 1, "frequent": false}, {"id": "lyngby-gazoz", "name": "Lyngby Gazoz", "category": "Beverages", "unit": "case", "step": 1, "frequent": false}, {"id": "mango-tamek", "name": "Mango Tamek", "category": "Beverages", "unit": "case", "step": 1, "frequent": false}, {"id": "harboe-cola", "name": "Harboe Cola", "category": "Beverages", "unit": "case", "step": 1, "frequent": false}, {"id": "harboe-cola-zero", "name": "Harboe Cola Zero", "category": "Beverages", "unit": "case", "step": 1, "frequent": false}, {"id": "harboe-topform", "name": "Harboe Topform", "category": "Beverages", "unit": "case", "step": 1, "frequent": false}, {"id": "faxe-kondi", "name": "Faxe Kondi", "category": "Beverages", "unit": "case", "step": 1, "frequent": false}, {"id": "faxe-kondi-orange", "name": "Faxe Kondi Orange", "category": "Beverages", "unit": "case", "step": 1, "frequent": false}, {"id": "faxe-kondi-exotic", "name": "Faxe Kondi Exotic", "category": "Beverages", "unit": "case", "step": 1, "frequent": false}, {"id": "faxe-kondi-lemonade", "name": "Faxe Kondi Lemonade", "category": "Beverages", "unit": "case", "step": 1, "frequent": false}, {"id": "harboe-apollo-sparkling-water", "name": "Harboe Apollo Sparkling Water", "category": "Beverages", "unit": "case", "step": 1, "frequent": false}, {"id": "ayran", "name": "Ayran", "category": "Beverages", "unit": "case", "step": 1, "frequent": false}, {"id": "s-bogaard-elderflower", "name": "Søbogaard Elderflower", "category": "Beverages", "unit": "case", "step": 1, "frequent": false}, {"id": "bottled-water", "name": "Bottled Water", "category": "Beverages", "unit": "case", "step": 1, "frequent": true}, {"id": "apple-juice", "name": "Apple Juice", "category": "Beverages", "unit": "case", "step": 1, "frequent": false}, {"id": "orange-juice", "name": "Orange Juice", "category": "Beverages", "unit": "case", "step": 1, "frequent": false}, {"id": "toothpicks", "name": "Toothpicks", "category": "To-Go", "unit": "packet", "step": 1, "frequent": false}, {"id": "disposable-forks", "name": "Disposable Forks", "category": "To-Go", "unit": "box", "step": 1, "frequent": false}, {"id": "disposable-knives", "name": "Disposable Knives", "category": "To-Go", "unit": "box", "step": 1, "frequent": false}, {"id": "straws", "name": "Straws", "category": "To-Go", "unit": "box", "step": 1, "frequent": false}, {"id": "salt-sachets", "name": "Salt Sachets", "category": "To-Go", "unit": "box", "step": 1, "frequent": false}, {"id": "pepper-sachets", "name": "Pepper Sachets", "category": "To-Go", "unit": "box", "step": 1, "frequent": false}, {"id": "sugar-sachets", "name": "Sugar Sachets", "category": "To-Go", "unit": "box", "step": 1, "frequent": false}, {"id": "sandwich-bags", "name": "Sandwich Bags", "category": "Packaging", "unit": "box", "step": 1, "frequent": false}, {"id": "aluminum-foil", "name": "Aluminum Foil", "category": "Packaging", "unit": "roll", "step": 1, "frequent": false}, {"id": "rubber-bands", "name": "Rubber Bands", "category": "Packaging", "unit": "packet", "step": 1, "frequent": false}, {"id": "burger-skewers", "name": "Burger Skewers", "category": "Packaging", "unit": "packet", "step": 1, "frequent": false}, {"id": "sauce-cups-lids-b-arnaise", "name": "Sauce Cups + Lids (Béarnaise)", "category": "Packaging", "unit": "box", "step": 1, "frequent": false}, {"id": "sauce-cups-lids-dip", "name": "Sauce Cups + Lids (Dip)", "category": "Packaging", "unit": "box", "step": 1, "frequent": false}, {"id": "pasta-containers-lids-bags", "name": "Pasta Containers + Lids + Bags", "category": "Packaging", "unit": "box", "step": 1, "frequent": false}, {"id": "nacho-trays", "name": "Nacho Trays", "category": "Packaging", "unit": "box", "step": 1, "frequent": false}, {"id": "small-salad-bowls", "name": "Small Salad Bowls", "category": "Packaging", "unit": "box", "step": 1, "frequent": false}, {"id": "cling-film", "name": "Cling Film", "category": "Packaging", "unit": "roll", "step": 1, "frequent": false}, {"id": "burger-boxes", "name": "Burger Boxes", "category": "Packaging", "unit": "box", "step": 1, "frequent": false}, {"id": "french-fry-trays", "name": "French Fry Trays", "category": "Packaging", "unit": "box", "step": 1, "frequent": false}, {"id": "salad-boxes-lids", "name": "Salad Boxes + Lids", "category": "Packaging", "unit": "box", "step": 1, "frequent": false}, {"id": "hairnets", "name": "Hairnets", "category": "Miscellaneous", "unit": "box", "step": 1, "frequent": false}, {"id": "gloves", "name": "Gloves", "category": "Miscellaneous", "unit": "box", "step": 1, "frequent": false}, {"id": "kitchen-rolls", "name": "Kitchen Rolls", "category": "Miscellaneous", "unit": "box", "step": 1, "frequent": false}, {"id": "napkins", "name": "Napkins", "category": "Miscellaneous", "unit": "box", "step": 1, "frequent": false}, {"id": "wet-wipes", "name": "Wet Wipes", "category": "Miscellaneous", "unit": "box", "step": 1, "frequent": false}, {"id": "garbage-bags", "name": "Garbage Bags", "category": "Miscellaneous", "unit": "roll", "step": 1, "frequent": false}, {"id": "pizza-bags", "name": "Pizza Bags", "category": "Miscellaneous", "unit": "packet", "step": 1, "frequent": false}, {"id": "grill-carry-bags", "name": "Grill / Carry Bags", "category": "Miscellaneous", "unit": "packet", "step": 1, "frequent": false}, {"id": "receipt-rolls", "name": "Receipt Rolls", "category": "Miscellaneous", "unit": "box", "step": 1, "frequent": false}, {"id": "gas-cylinder-stove", "name": "Gas Cylinder (Stove)", "category": "Miscellaneous", "unit": "piece", "step": 1, "frequent": false}, {"id": "hand-soap", "name": "Hand Soap", "category": "Cleaning", "unit": "bottle", "step": 1, "frequent": false}, {"id": "dishwashing-liquid", "name": "Dishwashing Liquid", "category": "Cleaning", "unit": "bottle", "step": 1, "frequent": false}, {"id": "hand-sanitizer", "name": "Hand Sanitizer", "category": "Cleaning", "unit": "bottle", "step": 1, "frequent": false}, {"id": "degreaser", "name": "Degreaser", "category": "Cleaning", "unit": "bottle", "step": 1, "frequent": false}, {"id": "glass-cleaner", "name": "Glass Cleaner", "category": "Cleaning", "unit": "bottle", "step": 1, "frequent": false}, {"id": "universal-cleaner", "name": "Universal Cleaner", "category": "Cleaning", "unit": "bottle", "step": 1, "frequent": false}, {"id": "bleach", "name": "Bleach", "category": "Cleaning", "unit": "bottle", "step": 1, "frequent": false}, {"id": "steel-wool", "name": "Steel Wool", "category": "Cleaning", "unit": "packet", "step": 1, "frequent": false}, {"id": "scrub-sponges-green-yellow", "name": "Scrub Sponges (Green/Yellow)", "category": "Cleaning", "unit": "packet", "step": 1, "frequent": false}, {"id": "stainless-steel-cleaner", "name": "Stainless Steel Cleaner", "category": "Cleaning", "unit": "bottle", "step": 1, "frequent": false}, {"id": "dishwasher-detergent", "name": "Dishwasher Detergent", "category": "Cleaning", "unit": "bottle", "step": 1, "frequent": false}, {"id": "rinse-aid", "name": "Rinse Aid", "category": "Cleaning", "unit": "bottle", "step": 1, "frequent": false}, {"id": "cr-me-fra-che", "name": "Crème Fraîche", "category": "Common Extras", "unit": "bottle", "step": 5, "frequent": true}, {"id": "mascarpone", "name": "Mascarpone", "category": "Common Extras", "unit": "bottle", "step": 1, "frequent": false}, {"id": "burger-meat", "name": "Burger Meat", "category": "Common Extras", "unit": "kg", "step": 2.5, "frequent": true}, {"id": "tomatoes", "name": "Tomatoes", "category": "Common Extras", "unit": "box", "step": 1, "frequent": true}, {"id": "pizza-boxes", "name": "Pizza Boxes", "category": "Common Extras", "unit": "box", "step": 1, "frequent": false}, {"id": "lollipops", "name": "Lollipops", "category": "Common Extras", "unit": "box", "step": 1, "frequent": false}, {"id": "mango-topping", "name": "Mango Topping", "category": "Common Extras", "unit": "bottle", "step": 1, "frequent": false}, {"id": "truffle-sauce", "name": "Truffle Sauce", "category": "Common Extras", "unit": "bottle", "step": 1, "frequent": false}, {"id": "meat-sauce", "name": "Meat Sauce", "category": "Common Extras", "unit": "box", "step": 1, "frequent": false}, {"id": "printing-paper", "name": "Printing Paper", "category": "Common Extras", "unit": "packet", "step": 1, "frequent": false}, {"id": "mini-pizza", "name": "Mini Pizza", "category": "Common Extras", "unit": "box", "step": 1, "frequent": false}];


const APP_VERSION = "1.2";
const UNITS = ["canteen","box","bottle","kg","wagon","packet","case","piece","bag","roll","tray","set","liter"];

// Keep the v2 storage keys used by the existing v1.1 deployment so updates do not lose data.
const STORE = {
  products: "pizzaOrder.products.v2",
  draft: "pizzaOrder.draft.v2",
  history: "pizzaOrder.history.v2",
  favorites: "pizzaOrder.favorites.v2"
};

const state = {
  products: [],
  selected: {},
  favorites: new Set(),
  filter: "frequent",
  search: "",
  category: "All",
  templateOrderId: null,
  completing: false
};

const $ = selector => document.querySelector(selector);
const productsEl = $("#products");
const previewEl = $("#preview");
const dateEl = $("#date");
const locationEl = $("#location");
const categoryEl = $("#category");
const doneButton = $("#done");

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function today() {
  const now = new Date();
  return new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function fmtDate(value) {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}

function fmtQty(value) {
  const number = Number(value);
  return Number.isInteger(number) ? String(number) : String(Number(number.toFixed(2)));
}

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function initProducts() {
  const saved = read(STORE.products, null);
  if (saved) {
    state.products = saved;
    return;
  }

  const oldCustom = read("pizzaOrder.custom.v1", []);
  state.products = [...BASE_PRODUCTS, ...oldCustom];
  write(STORE.products, state.products);
}

function migrateHistory() {
  if (localStorage.getItem(STORE.history) !== null) return;
  write(STORE.history, read("pizzaOrder.history.v1", []));
}

function load() {
  $("#appVersion").textContent = APP_VERSION;
  initProducts();
  migrateHistory();

  const savedFavorites = read(STORE.favorites, read("pizzaOrder.favorites.v1", null));
  state.favorites = new Set(savedFavorites || state.products.filter(p => p.frequent).map(p => p.id));

  const draft = read(STORE.draft, read("pizzaOrder.draft.v1", null));
  dateEl.value = draft?.date || today();
  locationEl.value = draft?.location || "Lyngby";
  state.selected = draft?.selected || {};

  buildCategories();
  render();
  generate();
  renderHistory();
  updateTemplateBanner();
}

function saveProducts() {
  write(STORE.products, state.products);
  buildCategories();
  render();
  renderManageProducts();
  generate();
}

function buildCategories() {
  const current = categoryEl.value || "All";
  const categories = [...new Set(
    state.products.filter(p => p.active !== false).map(p => p.category)
  )].sort();

  categoryEl.innerHTML = '<option value="All">All categories</option>' +
    categories.map(category => `<option value="${esc(category)}">${esc(category)}</option>`).join("");
  categoryEl.value = categories.includes(current) ? current : "All";
}

function matchesProduct(product) {
  if (product.active === false) return false;
  const search = state.search.trim().toLowerCase();
  const searchMatch = !search ||
    product.name.toLowerCase().includes(search) ||
    product.category.toLowerCase().includes(search);
  const categoryMatch = state.category === "All" || product.category === state.category;
  const filterMatch = state.filter === "all" || state.favorites.has(product.id);
  return searchMatch && categoryMatch && filterMatch;
}

function selectionFor(product) {
  return state.selected[product.id] || {
    qty: 0,
    unit: product.unit,
    name: product.name,
    category: product.category
  };
}

function render() {
  const products = state.products.filter(matchesProduct);
  $("#visible").textContent = products.length;

  if (!products.length) {
    productsEl.innerHTML = '<div class="empty">No products match this filter.</div>';
    updateSummary();
    return;
  }

  productsEl.innerHTML = products.map(product => {
    const item = selectionFor(product);
    const selected = Number(item.qty) > 0;
    const units = [...new Set([product.unit, ...UNITS])];

    return `<article class="product ${selected ? "selected" : ""}" data-id="${product.id}">
      <div class="name-row">
        <input class="check" type="checkbox" ${selected ? "checked" : ""} aria-label="Select ${esc(product.name)}">
        <div>
          <h3 class="title">${esc(product.name)}</h3>
          <p class="cat">${esc(product.category)} · step ${product.step}</p>
        </div>
      </div>
      <button class="star ${state.favorites.has(product.id) ? "active" : ""}" aria-label="Toggle frequent item">★</button>
      <div class="qty">
        <button class="minus" aria-label="Decrease quantity">−</button>
        <input class="qty-input" type="number" min="0" step="${product.step}" value="${selected ? fmtQty(item.qty) : "0"}" inputmode="decimal">
        <button class="plus" aria-label="Increase quantity">+</button>
        <select class="unit">${units.map(unit => `<option value="${unit}" ${item.unit === unit ? "selected" : ""}>${unit}</option>`).join("")}</select>
      </div>
    </article>`;
  }).join("");

  updateSummary();
}

function setQuantity(product, quantity, unit) {
  const cleanQuantity = Math.max(0, Number(quantity) || 0);
  if (cleanQuantity <= 0) {
    delete state.selected[product.id];
  } else {
    state.selected[product.id] = {
      qty: Number(cleanQuantity.toFixed(2)),
      unit: unit || product.unit,
      name: product.name,
      category: product.category
    };
  }
  persistDraft();
  render();
  generate();
}

function updateSummary() {
  $("#selected").textContent = Object.values(state.selected).filter(item => Number(item.qty) > 0).length;
}

function persistDraft() {
  write(STORE.draft, {
    date: dateEl.value,
    location: locationEl.value.trim() || "Lyngby",
    selected: state.selected
  });
}

function generate() {
  const items = state.products
    .map(product => state.selected[product.id] && Number(state.selected[product.id].qty) > 0
      ? { product, item: state.selected[product.id] }
      : null)
    .filter(Boolean);

  const header = `${locationEl.value.trim() || "Lyngby"} – ${fmtDate(dateEl.value)}`;
  const lines = items.map(({ product, item }) =>
    `- ${product.name} – ${fmtQty(item.qty)} ${item.unit}`
  );

  previewEl.value = lines.length
    ? `${header}\n\n${lines.join("\n")}`
    : `${header}\n\nNo products selected.`;
  updateSummary();
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

async function copyText(text, successMessage = "Order copied") {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    previewEl.value = text;
    previewEl.focus();
    previewEl.select();
    document.execCommand("copy");
  }
  showToast(successMessage);
}

async function copyCurrentList() {
  generate();
  await copyText(previewEl.value);
}

function currentItems() {
  return Object.entries(state.selected)
    .filter(([, item]) => Number(item.qty) > 0)
    .map(([id, item]) => ({ id, ...item }));
}

function saveNewOrder() {
  const items = currentItems();
  if (!items.length) return false;

  const history = read(STORE.history, []);
  history.unshift({
    id: `${dateEl.value}-${Date.now()}`,
    date: dateEl.value,
    location: locationEl.value.trim() || "Lyngby",
    items,
    savedAt: new Date().toISOString()
  });
  write(STORE.history, history.slice(0, 60));
  renderHistory();
  return true;
}

function orderDone() {
  if (state.completing) return;
  if (!currentItems().length) {
    showToast("Select at least one product");
    return;
  }

  state.completing = true;
  doneButton.disabled = true;

  const saved = saveNewOrder();
  if (saved) {
    state.selected = {};
    state.templateOrderId = null;
    dateEl.value = today();
    persistDraft();
    render();
    generate();
    updateTemplateBanner();
    showToast("Order saved and cleared");
  }

  setTimeout(() => {
    state.completing = false;
    doneButton.disabled = false;
  }, 400);
}

function loadOrderAsTemplate(order) {
  state.selected = {};
  order.items.forEach(item => {
    state.selected[item.id] = {
      qty: item.qty,
      unit: item.unit,
      name: item.name,
      category: item.category
    };
  });

  locationEl.value = order.location || "Lyngby";
  dateEl.value = today();
  state.templateOrderId = order.id;
  persistDraft();
  render();
  generate();
  updateTemplateBanner();
  window.scrollTo({ top: 0, behavior: "smooth" });
  showToast("Saved order loaded as a template");
}

function updateTemplateBanner() {
  const banner = $("#editBanner");
  banner.hidden = !state.templateOrderId;
}

function clearOrder() {
  state.selected = {};
  state.templateOrderId = null;
  persistDraft();
  render();
  generate();
  updateTemplateBanner();
  showToast("Current order cleared");
}

function renderHistory() {
  const historyEl = $("#history");
  const history = read(STORE.history, []);

  if (!history.length) {
    historyEl.innerHTML = '<div class="empty">Saved orders will appear here.</div>';
    return;
  }

  historyEl.innerHTML = history.slice(0, 20).map(order =>
    `<div class="history-item" data-id="${order.id}">
      <div class="history-meta">
        <strong>${esc(order.location)} – ${fmtDate(order.date)}</strong>
        <span>${order.items.length} products · saved ${new Date(order.savedAt || order.updatedAt).toLocaleString()}</span>
      </div>
      <div class="history-actions">
        <button class="btn small ghost copy-history">Copy</button>
        <button class="btn small ghost edit-history">Edit</button>
        <button class="btn small danger delete-history">Delete</button>
      </div>
    </div>`
  ).join("");
}

function addCustomProduct() {
  const name = $("#customName").value.trim();
  const category = $("#customCategory").value.trim() || "Custom";
  const unit = $("#customUnit").value;
  const step = Math.max(.1, Number($("#customStep").value) || 1);
  if (!name) return showToast("Enter a product name");

  let id = "custom-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  if (state.products.some(product => product.id === id)) id += `-${Date.now()}`;

  state.products.push({ id, name, category, unit, step, frequent: false, custom: true, active: true });
  state.favorites.add(id);
  write(STORE.favorites, [...state.favorites]);
  $("#customName").value = "";
  saveProducts();
  showToast("Custom product added");
}

function renderManageProducts() {
  const container = $("#manageProducts");
  if (!container) return;

  const query = ($("#manageSearch")?.value || "").toLowerCase().trim();
  const products = state.products.filter(product =>
    !query || product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query)
  );

  container.innerHTML = products.map(product =>
    `<div class="manage-row" data-id="${product.id}">
      <input class="manage-name" value="${esc(product.name)}" aria-label="Product name">
      <input class="manage-category" value="${esc(product.category)}" aria-label="Product category">
      <select class="manage-unit">${UNITS.map(unit => `<option ${product.unit === unit ? "selected" : ""}>${unit}</option>`).join("")}</select>
      <input class="manage-step" type="number" min="0.1" step="0.1" value="${product.step}" aria-label="Quantity step">
      <label class="toggle"><input class="manage-active" type="checkbox" ${product.active === false ? "" : "checked"}> Active</label>
      <button class="btn small primary save-product">Save</button>
      <button class="btn small danger delete-product">Delete</button>
    </div>`
  ).join("");
}

productsEl.addEventListener("click", event => {
  const card = event.target.closest(".product");
  if (!card) return;
  const product = state.products.find(item => item.id === card.dataset.id);
  if (!product) return;

  const quantityInput = card.querySelector(".qty-input");
  const unitSelect = card.querySelector(".unit");
  const current = Number(quantityInput.value) || 0;

  if (event.target.classList.contains("plus")) {
    setQuantity(product, current + Number(product.step), unitSelect.value);
  }
  if (event.target.classList.contains("minus")) {
    setQuantity(product, Math.max(0, current - Number(product.step)), unitSelect.value);
  }
  if (event.target.classList.contains("star")) {
    state.favorites.has(product.id) ? state.favorites.delete(product.id) : state.favorites.add(product.id);
    write(STORE.favorites, [...state.favorites]);
    render();
  }
});

productsEl.addEventListener("change", event => {
  const card = event.target.closest(".product");
  if (!card) return;
  const product = state.products.find(item => item.id === card.dataset.id);
  if (!product) return;

  const quantityInput = card.querySelector(".qty-input");
  const unitSelect = card.querySelector(".unit");

  if (event.target.classList.contains("check")) {
    setQuantity(product, event.target.checked ? (Number(quantityInput.value) || product.step || 1) : 0, unitSelect.value);
  }
  if (event.target.classList.contains("qty-input")) {
    setQuantity(product, quantityInput.value, unitSelect.value);
  }
  if (event.target.classList.contains("unit")) {
    setQuantity(product, Number(quantityInput.value) || product.step || 1, unitSelect.value);
  }
});

$("#search").addEventListener("input", event => {
  state.search = event.target.value;
  render();
});

categoryEl.addEventListener("change", event => {
  state.category = event.target.value;
  render();
});

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(item => item.classList.toggle("active", item === button));
    render();
  });
});

locationEl.addEventListener("input", () => { persistDraft(); generate(); });
dateEl.addEventListener("change", () => { persistDraft(); generate(); });
$("#generate").addEventListener("click", () => {
  generate();
  $("#previewSection").scrollIntoView({ behavior: "smooth" });
});
$("#copy").addEventListener("click", copyCurrentList);
$("#done").addEventListener("click", orderDone);
$("#clear").addEventListener("click", clearOrder);
$("#addCustom").addEventListener("click", addCustomProduct);
$("#manageSearch").addEventListener("input", renderManageProducts);

$("#manageSection").addEventListener("toggle", event => {
  if (event.target.open) renderManageProducts();
});

$("#history").addEventListener("click", async event => {
  const row = event.target.closest(".history-item");
  if (!row) return;

  const history = read(STORE.history, []);
  const order = history.find(item => item.id === row.dataset.id);
  if (!order) return;

  if (event.target.classList.contains("edit-history")) {
    loadOrderAsTemplate(order);
  }

  if (event.target.classList.contains("copy-history")) {
    const text = `${order.location} – ${fmtDate(order.date)}\n\n${order.items.map(item =>
      `- ${item.name} – ${fmtQty(item.qty)} ${item.unit}`
    ).join("\n")}`;
    await copyText(text, "Saved order copied");
  }

  if (event.target.classList.contains("delete-history")) {
    if (!confirm("Delete this saved order?")) return;
    write(STORE.history, history.filter(item => item.id !== order.id));
    if (state.templateOrderId === order.id) {
      state.templateOrderId = null;
      updateTemplateBanner();
    }
    renderHistory();
    showToast("Saved order deleted");
  }
});

$("#manageProducts").addEventListener("click", event => {
  const row = event.target.closest(".manage-row");
  if (!row) return;
  const index = state.products.findIndex(product => product.id === row.dataset.id);
  if (index < 0) return;

  if (event.target.classList.contains("save-product")) {
    const oldProduct = state.products[index];
    const updated = {
      ...oldProduct,
      name: row.querySelector(".manage-name").value.trim() || oldProduct.name,
      category: row.querySelector(".manage-category").value.trim() || oldProduct.category,
      unit: row.querySelector(".manage-unit").value,
      step: Math.max(.1, Number(row.querySelector(".manage-step").value) || 1),
      active: row.querySelector(".manage-active").checked
    };
    state.products[index] = updated;
    if (state.selected[oldProduct.id]) {
      state.selected[oldProduct.id] = {
        ...state.selected[oldProduct.id],
        name: updated.name,
        category: updated.category,
        unit: state.selected[oldProduct.id].unit || updated.unit
      };
    }
    saveProducts();
    persistDraft();
    showToast("Product updated");
  }

  if (event.target.classList.contains("delete-product")) {
    if (!confirm("Delete this product from the master list?")) return;
    const productId = state.products[index].id;
    delete state.selected[productId];
    state.favorites.delete(productId);
    state.products.splice(index, 1);
    write(STORE.favorites, [...state.favorites]);
    saveProducts();
    persistDraft();
    showToast("Product deleted");
  }
});

let installPrompt = null;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  $("#install").hidden = false;
});

$("#install").addEventListener("click", async () => {
  if (!installPrompt) return showToast("Use browser menu → Add to Home screen");
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  $("#install").hidden = true;
});

let waitingRegistration = null;
let reloadingForUpdate = false;

function showUpdateBanner(registration) {
  waitingRegistration = registration;
  $("#updateBanner").hidden = false;
}

async function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || !location.protocol.startsWith("http")) return;

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloadingForUpdate) return;
    reloadingForUpdate = true;
    window.location.reload();
  });

  try {
    const registration = await navigator.serviceWorker.register("./service-worker.js", { updateViaCache: "none" });

    if (registration.waiting && navigator.serviceWorker.controller) {
      showUpdateBanner(registration);
    }

    registration.addEventListener("updatefound", () => {
      const installingWorker = registration.installing;
      if (!installingWorker) return;
      installingWorker.addEventListener("statechange", () => {
        if (installingWorker.state === "installed" && navigator.serviceWorker.controller) {
          showUpdateBanner(registration);
        }
      });
    });

    setTimeout(() => registration.update(), 1500);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") registration.update();
    });
  } catch (error) {
    console.error("Service worker registration failed", error);
  }
}

$("#updateNow").addEventListener("click", () => {
  const worker = waitingRegistration?.waiting;
  if (!worker) {
    $("#updateBanner").hidden = true;
    return showToast("No update is waiting");
  }
  $("#updateNow").disabled = true;
  worker.postMessage({ type: "SKIP_WAITING" });
});

$("#updateLater").addEventListener("click", () => {
  $("#updateBanner").hidden = true;
});

load();
registerServiceWorker();
