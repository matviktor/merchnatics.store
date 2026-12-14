var shopState = {
  cat: "all",
  brand: "",
  price: "any",
  grades: [],
  status: "all",
  line: "all",
  q: "",
  sort: "featured"
};

var PRICE_BANDS = [
  ["any", "Any price"],
  ["u100", "Under $100"],
  ["100", "$100 – $250"],
  ["250", "$250 – $500"],
  ["500", "$500 and over"]
];

function readShopUrl() {
  var params = new URLSearchParams(location.search);
  var cat = params.get("cat") || "all";
  if (cat !== "all" && !getCategory(cat)) cat = "all";
  var brand = params.get("brand") || "";
  var names = categoryBrands(cat === "all" ? "" : cat);
  if (cat !== "all" && brand && names.indexOf(brand) === -1) brand = "";
  var price = params.get("price") || "any";
  var ok = false;
  var i;
  for (i = 0; i < PRICE_BANDS.length; i++) if (PRICE_BANDS[i][0] === price) ok = true;
  if (!ok) price = "any";
  var allowed = { A: 1, B: 1, C: 1, D: 1, E: 1, F: 1, New: 1 };
  var grades = params.getAll("grade").filter(function (grade) { return allowed[grade]; });
  var status = params.get("status") || "all";
  if (status !== "authenticated" && status !== "unverified") status = "all";
  var line = params.get("line") || "all";
  if (line !== "archive" && line !== "new") line = "all";
  var sort = params.get("sort") || "featured";
  if (sort !== "low" && sort !== "high" && sort !== "name") sort = "featured";
  shopState = {
    cat: cat,
    brand: brand,
    price: price,
    grades: grades,
    status: status,
    line: line,
    q: (params.get("q") || "").trim(),
    sort: sort
  };
}

function writeShopUrl() {
  var params = new URLSearchParams();
  if (shopState.cat !== "all") params.set("cat", shopState.cat);
  if (shopState.brand) params.set("brand", shopState.brand);
  if (shopState.price !== "any") params.set("price", shopState.price);
  var i;
  for (i = 0; i < shopState.grades.length; i++) params.append("grade", shopState.grades[i]);
  if (shopState.status !== "all") params.set("status", shopState.status);
  if (shopState.line !== "all") params.set("line", shopState.line);
  if (shopState.q) params.set("q", shopState.q);
  if (shopState.sort !== "featured") params.set("sort", shopState.sort);
  var qs = params.toString();
  history.replaceState(null, "", qs ? "shop.html?" + qs : "shop.html");
}

function inPrice(product) {
  var price = product.price;
  if (shopState.price === "u100") return price < 100;
  if (shopState.price === "100") return price >= 100 && price <= 250;
  if (shopState.price === "250") return price > 250 && price <= 500;
  if (shopState.price === "500") return price > 500;
  return true;
}

function filteredProducts() {
  var query = shopState.q.toLowerCase();
  var list = PRODUCTS.filter(function (product) {
    if (shopState.cat !== "all" && product.category !== shopState.cat) return false;
    if (shopState.brand && product.brand !== shopState.brand) return false;
    if (!inPrice(product)) return false;
    if (shopState.grades.length && shopState.grades.indexOf(product.grade) === -1) return false;
    if (shopState.status === "authenticated" && !(isArchive(product) && product.status === "Authenticated")) return false;
    if (shopState.status === "unverified" && product.status !== "Unverified") return false;
    if (shopState.line === "archive" && product.line !== "archive") return false;
    if (shopState.line === "new" && product.line === "archive") return false;
    if (query) {
      var hay = (displayName(product) + " " + displayBrand(product) + " " + categoryName(product.category)).toLowerCase();
      if (hay.indexOf(query) === -1) return false;
    }
    return true;
  });
  list.sort(function (a, b) {
    if (shopState.sort === "low") return a.price - b.price;
    if (shopState.sort === "high") return b.price - a.price;
    if (shopState.sort === "name") return displayName(a).localeCompare(displayName(b));
    return Number(b.featured || false) - Number(a.featured || false) || displayName(a).localeCompare(displayName(b));
  });
  return list;
}

function renderShopHead() {
  var category = shopState.cat === "all" ? null : getCategory(shopState.cat);
  var title = document.getElementById("shop-title");
  var deck = document.getElementById("shop-deck");
  var kicker = document.getElementById("shop-kicker");
  if (shopState.brand && category) {
    title.textContent = shopState.brand;
    deck.textContent = category.name + " · " + category.deck;
    kicker.textContent = category.name;
    document.title = shopState.brand + " — " + brandMark();
  } else if (category) {
    title.textContent = category.name;
    deck.textContent = category.deck;
    kicker.textContent = categoryBrands(category.slug).join(" · ");
    document.title = category.name + " — " + brandMark();
  } else if (shopState.q) {
    title.textContent = "Search";
    deck.textContent = "Results for “" + shopState.q + "”.";
    kicker.textContent = "Catalog";
    document.title = "Search — " + brandMark();
  } else {
    title.textContent = "Authentics & Pre Used";
    deck.textContent = "Pre-owned pieces with a verified route, a grade and a status. Browse by category and brand.";
    kicker.textContent = "The shop";
    document.title = "Authentics & Pre Used — " + brandMark();
  }
}

function renderBrandPicker() {
  var mount = document.getElementById("brand-picker");
  var houses = housesIn(shopState.cat === "all" ? "" : shopState.cat);
  var html = '<a class="brand-chip' + (shopState.brand ? "" : " is-on") + '" href="#" data-brand="">All brands</a>';
  var i;
  for (i = 0; i < houses.length; i++) {
    var on = houses[i].name === shopState.brand ? " is-on" : "";
    html += '<a class="brand-chip' + on + '" href="#" data-brand="' + escapeHtml(houses[i].name) + '">' + escapeHtml(houses[i].name) + "</a>";
  }
  mount.innerHTML = html;
}

function renderShopGrid() {
  var list = filteredProducts();
  document.getElementById("result-count").textContent = list.length + (list.length === 1 ? " piece" : " pieces");
  var grid = document.getElementById("grid");
  if (!list.length) {
    grid.innerHTML = '<p class="empty-filter">Nothing matches these filters.</p>';
    return;
  }
  var html = "";
  var i;
  for (i = 0; i < list.length; i++) html += cardMarkup(list[i]);
  grid.innerHTML = html;
}

function choice(name, value, label, checked, type) {
  return '<label class="choice"><input type="' + type + '" name="' + name + '" value="' + escapeHtml(value) + '"' + (checked ? " checked" : "") + "> " + label + "</label>";
}

function buildFilters() {
  var form = document.getElementById("filters");
  var html = '<fieldset class="field"><legend>Category</legend>';
  html += choice("cat", "all", "All", shopState.cat === "all", "radio");
  var i;
  for (i = 0; i < CATEGORIES.length; i++) {
    html += choice("cat", CATEGORIES[i].slug, escapeHtml(CATEGORIES[i].name), shopState.cat === CATEGORIES[i].slug, "radio");
  }
  html += "</fieldset>";

  var houses = housesIn(shopState.cat === "all" ? "" : shopState.cat);
  html += '<fieldset class="field"><legend>Brand</legend>';
  html += choice("brand", "", "All brands", !shopState.brand, "radio");
  for (i = 0; i < houses.length; i++) {
    html += choice("brand", houses[i].name, escapeHtml(houses[i].name), shopState.brand === houses[i].name, "radio");
  }
  html += "</fieldset>";

  html += '<fieldset class="field"><legend>Price</legend>';
  for (i = 0; i < PRICE_BANDS.length; i++) {
    html += choice("price", PRICE_BANDS[i][0], PRICE_BANDS[i][1], shopState.price === PRICE_BANDS[i][0], "radio");
  }
  html += "</fieldset>";

  html += '<fieldset class="field"><legend>Condition grade</legend>';
  var grades = ["New", "A", "B", "C", "D", "E", "F"];
  for (i = 0; i < grades.length; i++) {
    var label = grades[i] === "New" ? "New" : grades[i] + " · " + GRADE_COPY[grades[i]];
    html += choice("grade", grades[i], label, shopState.grades.indexOf(grades[i]) !== -1, "checkbox");
  }
  html += "</fieldset>";

  html += '<fieldset class="field"><legend>Authentication</legend>';
  html += choice("status", "all", "Any status", shopState.status === "all", "radio");
  html += choice("status", "authenticated", "Authenticated", shopState.status === "authenticated", "radio");
  html += choice("status", "unverified", "Unverified", shopState.status === "unverified", "radio");
  html += "</fieldset>";

  html += '<fieldset class="field"><legend>New or pre-owned</legend>';
  html += choice("line", "all", "All", shopState.line === "all", "radio");
  html += choice("line", "archive", "Pre-owned", shopState.line === "archive", "radio");
  html += choice("line", "new", "New", shopState.line === "new", "radio");
  html += "</fieldset>";
  html += '<button class="btn" type="button" id="clear-filters">Clear filters</button>';
  form.innerHTML = html;
}

function readForm() {
  var form = document.getElementById("filters");
  shopState.cat = form.elements.cat.value;
  shopState.brand = form.elements.brand.value;
  var names = categoryBrands(shopState.cat === "all" ? "" : shopState.cat);
  if (shopState.brand && names.indexOf(shopState.brand) === -1) shopState.brand = "";
  shopState.price = form.elements.price.value;
  shopState.status = form.elements.status.value;
  shopState.line = form.elements.line.value;
  shopState.grades = [];
  var boxes = form.querySelectorAll('input[name="grade"]');
  var n;
  for (n = 0; n < boxes.length; n++) if (boxes[n].checked) shopState.grades.push(boxes[n].value);
}

function renderAll() {
  renderShopHead();
  renderBrandPicker();
  renderShopGrid();
}

function initShop() {
  readShopUrl();
  buildFilters();
  document.getElementById("sort").value = shopState.sort;
  var form = document.getElementById("filters");
  form.addEventListener("change", function () {
    readForm();
    writeShopUrl();
    buildFilters();
    renderAll();
  });
  form.addEventListener("click", function (event) {
    if (event.target.id === "clear-filters") {
      shopState = { cat: "all", brand: "", price: "any", grades: [], status: "all", line: "all", q: "", sort: "featured" };
      document.getElementById("sort").value = "featured";
      var search = document.getElementById("q");
      if (search) search.value = "";
      writeShopUrl();
      buildFilters();
      renderAll();
    }
  });
  document.getElementById("brand-picker").addEventListener("click", function (event) {
    var chip = event.target.closest("[data-brand]");
    if (!chip) return;
    event.preventDefault();
    shopState.brand = chip.getAttribute("data-brand");
    writeShopUrl();
    buildFilters();
    renderAll();
  });
  document.getElementById("sort").addEventListener("change", function (event) {
    shopState.sort = event.target.value;
    writeShopUrl();
    renderShopGrid();
  });
  renderAll();
}

initShop();
