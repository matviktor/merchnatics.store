function renderCart() {
  var mount = document.getElementById("cart");
  var lines = cartDetailed();
  if (!lines.length) {
    mount.innerHTML =
      '<div class="empty">' +
        "<h2>The cart is empty</h2>" +
        '<p class="deck">The floor is full of sample pieces.</p>' +
        '<a class="btn btn-fill" href="shop.html">Shop the floor</a>' +
      "</div>";
    return;
  }

  var html = '<ul class="cart-list">';
  var i;
  for (i = 0; i < lines.length; i++) {
    var line = lines[i];
    var product = line.product;
    html +=
      '<li class="cart-item">' +
        '<a class="cart-photo" href="product.html?id=' + encodeURIComponent(product.id) + '" tabindex="-1" aria-hidden="true">' +
          photoTag(product) +
        "</a>" +
        "<div>" +
          '<p class="eyebrow">' + escapeHtml(displayBrand(product)) + " · " + escapeHtml(gradeLabel(product.grade)) + "</p>" +
          '<h3><a href="product.html?id=' + encodeURIComponent(product.id) + '">' + escapeHtml(displayName(product)) + "</a></h3>" +
          '<div class="qty">' +
            '<button type="button" data-step="-1" data-id="' + escapeHtml(product.id) + '" aria-label="Decrease quantity of ' + escapeHtml(displayName(product)) + '">−</button>' +
            '<input type="text" readonly value="' + line.qty + '" aria-label="Quantity">' +
            '<button type="button" data-step="1" data-id="' + escapeHtml(product.id) + '" aria-label="Increase quantity of ' + escapeHtml(displayName(product)) + '">+</button>' +
          "</div>" +
        "</div>" +
        '<div class="cart-actions">' +
          "<p>" + money(line.lineTotal) + "</p>" +
          '<button type="button" class="linkish" data-remove data-id="' + escapeHtml(product.id) + '">Remove</button>' +
        "</div>" +
      "</li>";
  }
  html += "</ul>";
  html +=
    '<div class="totals">' +
      '<p class="subtotal"><span>Subtotal</span> <strong>' + money(cartSubtotal()) + "</strong></p>" +
      '<p class="fine">No shipping and no tax. Nothing will be charged.</p>' +
      '<a class="btn btn-fill" href="checkout.html">Checkout</a>' +
      '<a class="btn" href="shop.html">Continue on the floor</a>' +
    "</div>";
  mount.innerHTML = html;
}

function initCartPage() {
  var mount = document.getElementById("cart");
  mount.addEventListener("click", function (event) {
    var button = event.target.closest("button");
    if (!button) return;
    var id = button.getAttribute("data-id");
    if (!id) return;
    if (button.hasAttribute("data-remove")) {
      removeFromCart(id);
      return;
    }
    if (button.hasAttribute("data-step")) {
      var lines = cartDetailed();
      var i;
      for (i = 0; i < lines.length; i++) {
        if (lines[i].id === id) {
          var next = lines[i].qty + Number(button.getAttribute("data-step"));
          if (next < 1) next = 1;
          if (next > 9) next = 9;
          setQty(id, next);
        }
      }
    }
  });
  document.addEventListener("cart:change", renderCart);
  renderCart();
}

initCartPage();
