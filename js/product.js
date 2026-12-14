function renderMissing() {
  document.title = "Missing piece — " + brandMark();
  document.getElementById("pdp").innerHTML =
    '<div class="empty"><h1>This piece is not on the floor</h1><p class="deck">The sample catalog has no listing with that id.</p><a class="btn" href="shop.html">Back to the shop</a></div>';
}

function authBlock(product) {
  if (!isArchive(product)) {
    return (
      '<section class="auth-block">' +
        "<h2>Condition</h2>" +
        '<p class="grade-now">New <span>Unworn retail</span></p>' +
        "<p>" + escapeHtml(originCopy(product)) + "</p>" +
      "</section>"
    );
  }
  var rows = "";
  rows += "<div><dt>Route</dt><dd>" + escapeHtml(routeLabel(product)) + "</dd></div>";
  if (product.route === "third-party") {
    rows += "<div><dt>Authenticator</dt><dd>" + escapeHtml(product.authenticator) + "</dd></div>";
  }
  rows += "<div><dt>Commercial decision</dt><dd>" + escapeHtml(product.commercial) + "</dd></div>";
  rows += "<div><dt>Condition</dt><dd>" + escapeHtml(gradeLabel(product.grade)) + " · " + escapeHtml(GRADE_COPY[product.grade]) + "</dd></div>";
  rows += "<div><dt>Status</dt><dd>" + escapeHtml(product.status === "Unverified" ? "Unverified, origin not yet confirmed" : "Authenticated") + "</dd></div>";
  return (
    '<section class="auth-block">' +
      "<h2>Authentication</h2>" +
      authBadgeMarkup(product) +
      '<dl class="specs">' + rows + "</dl>" +
      gradeScaleMarkup(product.grade) +
      "<p>" + escapeHtml(originCopy(product)) + "</p>" +
      '<p class="fine">Sample status on this demo catalog. Unverified means origin is not yet confirmed.</p>' +
      '<p><a href="authenticate.html">How we authenticate</a></p>' +
    "</section>"
  );
}

function renderProduct(product) {
  document.title = displayName(product) + " — " + brandMark();
  var related = [];
  var i;
  for (i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i].brand === product.brand && PRODUCTS[i].id !== product.id) related.push(PRODUCTS[i]);
    if (related.length === 4) break;
  }
  var relatedHtml = "";
  if (related.length) {
    relatedHtml = '<section class="section"><div class="section-head"><h2>More ' + escapeHtml(product.brand) + '</h2></div><div class="product-grid">';
    for (i = 0; i < related.length; i++) relatedHtml += cardMarkup(related[i]);
    relatedHtml += "</div></section>";
  }
  document.getElementById("pdp").innerHTML =
    '<p class="crumbs"><a href="shop.html">Shop</a> / <a href="shop.html?cat=' + encodeURIComponent(product.category) + '">' + escapeHtml(categoryName(product.category)) + "</a> / <a href=\"shop.html?cat=" + encodeURIComponent(product.category) + "&brand=" + encodeURIComponent(product.brand) + '">' + escapeHtml(product.brand) + "</a></p>" +
    '<div class="pdp">' +
      '<div class="pdp-photo">' + photoTag(product, "hero-photo") + "</div>" +
      '<div class="pdp-buy">' +
        '<p class="card-brand">' + escapeHtml(displayBrand(product)) + "</p>" +
        "<h1>" + escapeHtml(displayName(product)) + "</h1>" +
        '<p class="price-lg">' + money(product.price) + "</p>" +
        '<p class="deck">' + escapeHtml(product.blurb) + "</p>" +
        authBlock(product) +
        '<form id="add-form" class="add-form">' +
          '<div class="qty">' +
            '<button type="button" data-step="-1" aria-label="Decrease quantity">−</button>' +
            '<input id="qty" type="number" min="1" max="9" value="1" inputmode="numeric" aria-label="Quantity">' +
            '<button type="button" data-step="1" aria-label="Increase quantity">+</button>' +
          "</div>" +
          '<button class="btn btn-fill" type="submit">Add to cart</button>' +
          '<p id="add-status" class="add-status" role="status"></p>' +
          '<p class="fine">Sample listing. Adding it only fills the cart in this browser.</p>' +
        "</form>" +
      "</div>" +
    "</div>" +
    relatedHtml;

  var qtyInput = document.getElementById("qty");
  var steps = document.querySelectorAll("[data-step]");
  var n;
  for (n = 0; n < steps.length; n++) {
    steps[n].addEventListener("click", function (event) {
      var next = (Number(qtyInput.value) || 1) + Number(event.currentTarget.getAttribute("data-step"));
      qtyInput.value = String(Math.max(1, Math.min(9, next)));
    });
  }
  document.getElementById("add-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var qty = Math.max(1, Math.min(9, Math.floor(Number(qtyInput.value) || 1)));
    qtyInput.value = String(qty);
    var result = addToCart(product.id, qty);
    var status = document.getElementById("add-status");
    if (result.capped && result.added === 0) status.textContent = "The cart already holds 9 of this piece.";
    else if (result.capped) status.textContent = "Added " + result.added + ". Nine is the limit for one piece.";
    else status.textContent = "Added " + result.added + " to the cart.";
  });
}

function initProduct() {
  var params = new URLSearchParams(location.search);
  var product = getProduct(params.get("id") || "");
  if (!product) renderMissing();
  else renderProduct(product);
}

initProduct();
