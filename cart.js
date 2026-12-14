var CART_KEY = "merch.cart.v1";

function readCart() {
  var raw;
  try {
    raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  } catch (err) {
    raw = [];
  }
  if (!Array.isArray(raw)) return [];
  return raw.filter(function (line) {
    return line && typeof line.id === "string" && getProduct(line.id) && Number(line.qty) > 0;
  }).map(function (line) {
    return {
      id: line.id,
      qty: Math.min(9, Math.floor(Number(line.qty)) || 1)
    };
  });
}

function writeCart(lines) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(lines));
  } catch (err) {
    /* Private mode or a full disk. The cart still updates for this page view. */
  }
  document.dispatchEvent(new CustomEvent("cart:change"));
}

function cartCount() {
  return readCart().reduce(function (sum, line) {
    return sum + line.qty;
  }, 0);
}

function addToCart(id, qty) {
  if (!getProduct(id)) return { ok: false, added: 0, capped: false };
  var add = Math.max(1, Math.min(9, Math.floor(Number(qty) || 1)));
  var lines = readCart();
  var found = null;
  var i;
  for (i = 0; i < lines.length; i++) {
    if (lines[i].id === id) found = lines[i];
  }
  var prev = found ? found.qty : 0;
  var next = Math.min(9, prev + add);
  if (found) found.qty = next;
  else lines.push({ id: id, qty: next });
  writeCart(lines);
  return { ok: true, qty: next, added: next - prev, capped: next < prev + add };
}

function setQty(id, qty) {
  var next = Math.floor(Number(qty) || 0);
  var lines = readCart();
  var out = [];
  var i;
  for (i = 0; i < lines.length; i++) {
    if (lines[i].id !== id) out.push(lines[i]);
    else if (next > 0) out.push({ id: id, qty: Math.min(9, next) });
  }
  writeCart(out);
}

function removeFromCart(id) {
  writeCart(readCart().filter(function (line) {
    return line.id !== id;
  }));
}

function clearCart() {
  writeCart([]);
}

function cartDetailed() {
  return readCart().map(function (line) {
    var product = getProduct(line.id);
    return {
      id: line.id,
      qty: line.qty,
      product: product,
      lineTotal: product.price * line.qty
    };
  });
}

function cartSubtotal() {
  return cartDetailed().reduce(function (sum, line) {
    return sum + line.lineTotal;
  }, 0);
}
