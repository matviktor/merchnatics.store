function digitsOnly(value) {
  return String(value).replace(/\D/g, "");
}

function expiryValid(value) {
  var match = /^(\d{2})\/(\d{2})$/.exec(value);
  if (!match) return false;
  var month = Number(match[1]);
  var year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) return false;
  return new Date(year, month, 1) > new Date();
}

function renderCheckoutSummary() {
  var lines = cartDetailed();
  var html = '<ul class="summary-list">';
  var i;
  for (i = 0; i < lines.length; i++) {
    html += "<li><span>" + escapeHtml(displayName(lines[i].product)) + " × " + lines[i].qty + "</span><span>" + money(lines[i].lineTotal) + "</span></li>";
  }
  html += "</ul>";
  html += '<p class="subtotal"><span>Subtotal</span> <strong>' + money(cartSubtotal()) + "</strong></p>";
  document.getElementById("checkout-summary").innerHTML = html;
}

function showCheckoutState() {
  var lines = cartDetailed();
  var empty = document.getElementById("checkout-empty");
  var layout = document.getElementById("checkout-layout");
  var success = document.getElementById("checkout-success");
  if (!lines.length && success.hidden) {
    empty.hidden = false;
    layout.hidden = true;
    return;
  }
  if (lines.length) {
    empty.hidden = true;
    layout.hidden = false;
    success.hidden = true;
    renderCheckoutSummary();
  }
}

function initCheckout() {
  var form = document.getElementById("checkout-form");
  var success = document.getElementById("checkout-success");
  var status = document.getElementById("checkout-status");
  var number = document.getElementById("card-number");
  var exp = document.getElementById("card-exp");
  var cvc = document.getElementById("card-cvc");

  number.addEventListener("input", function () {
    var digits = digitsOnly(number.value).slice(0, 16);
    number.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
  });
  exp.addEventListener("input", function () {
    var digits = digitsOnly(exp.value).slice(0, 4);
    exp.value = digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
  });
  cvc.addEventListener("input", function () {
    cvc.value = digitsOnly(cvc.value).slice(0, 4);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!cartDetailed().length) {
      showCheckoutState();
      return;
    }
    clearFormErrors(form);
    var name = document.getElementById("ship-name");
    var email = document.getElementById("ship-email");
    var address = document.getElementById("address");
    var city = document.getElementById("city");
    var postal = document.getElementById("postal");
    var country = document.getElementById("country");
    var cardName = document.getElementById("card-name");
    var cardDigits = digitsOnly(number.value);

    setFieldError(name, name.value.trim().length >= 2 ? "" : "Add the recipient name.");
    setFieldError(email, isEmail(email.value) ? "" : "Enter a valid email.");
    setFieldError(address, address.value.trim().length >= 4 ? "" : "Add a street address.");
    setFieldError(city, city.value.trim().length >= 2 ? "" : "Add a city.");
    setFieldError(postal, postal.value.trim().length >= 3 ? "" : "Add a postal code.");
    setFieldError(country, country.value ? "" : "Choose a country.");
    setFieldError(cardName, cardName.value.trim().length >= 2 ? "" : "Add the name on the card.");
    setFieldError(number, cardDigits.length === 16 ? "" : "Enter a 16-digit card number. Any digits will do.");
    setFieldError(exp, expiryValid(exp.value) ? "" : "Enter a future expiry as MM/YY.");
    setFieldError(cvc, digitsOnly(cvc.value).length >= 3 ? "" : "Enter a 3- or 4-digit CVC.");

    if (!focusFirstInvalid(form)) {
      status.textContent = "Check the highlighted fields.";
      return;
    }

    var lines = cartDetailed();
    var total = cartSubtotal();
    var code = "M-" + Date.now().toString(36).toUpperCase().slice(-6);
    var list = "";
    var i;
    for (i = 0; i < lines.length; i++) {
      list += "<li>" + escapeHtml(displayName(lines[i].product)) + " × " + lines[i].qty + "</li>";
    }
    clearCart();
    document.getElementById("order-code").textContent = code;
    document.getElementById("checkout-success-copy").textContent =
      "Noted for " + name.value.trim() + ". No payment was taken and nothing was sent.";
    document.getElementById("checkout-success-list").innerHTML = list;
    document.getElementById("checkout-success-total").textContent = money(total);
    layoutHidden();
    success.hidden = false;
    success.focus();
  });

  showCheckoutState();
}

function layoutHidden() {
  document.getElementById("checkout-layout").hidden = true;
  document.getElementById("checkout-empty").hidden = true;
}

initCheckout();
