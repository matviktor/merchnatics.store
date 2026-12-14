var sellPhotos = [];

function fillSellCategories() {
  var select = document.getElementById("category");
  var i;
  for (i = 0; i < CATEGORIES.length; i++) {
    var option = document.createElement("option");
    option.value = CATEGORIES[i].slug;
    option.textContent = CATEGORIES[i].name;
    select.appendChild(option);
  }
}

function setPhotoError(message) {
  var input = document.getElementById("photos");
  var slot = document.getElementById("photo-error");
  slot.textContent = message || "";
  if (message) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
}

function renderSellPreviews() {
  var list = document.getElementById("previews");
  list.innerHTML = "";
  var i;
  for (i = 0; i < sellPhotos.length; i++) {
    var item = document.createElement("li");
    var img = document.createElement("img");
    img.src = sellPhotos[i].url;
    img.alt = "Selected photograph " + (i + 1);
    var button = document.createElement("button");
    button.type = "button";
    button.className = "linkish";
    button.textContent = "Remove";
    button.setAttribute("aria-label", "Remove photograph " + (i + 1));
    button.setAttribute("data-index", String(i));
    item.appendChild(img);
    item.appendChild(button);
    list.appendChild(item);
  }
}

function clearSellPhotos() {
  var i;
  for (i = 0; i < sellPhotos.length; i++) URL.revokeObjectURL(sellPhotos[i].url);
  sellPhotos = [];
  renderSellPreviews();
  setPhotoError("");
}

function initSell() {
  fillSellCategories();
  var input = document.getElementById("photos");
  var list = document.getElementById("previews");
  var form = document.getElementById("sell-form");
  var success = document.getElementById("sell-success");
  var status = document.getElementById("sell-status");

  input.addEventListener("change", function () {
    var files = Array.prototype.slice.call(input.files || []);
    var error = "";
    var i;
    for (i = 0; i < files.length; i++) {
      if (sellPhotos.length >= 6) {
        error = "Six photographs is the limit on this demo.";
        break;
      }
      if (!files[i].type || files[i].type.indexOf("image/") !== 0) {
        error = "Photographs need to be image files.";
        continue;
      }
      if (files[i].size > 8 * 1024 * 1024) {
        error = "Each photograph needs to be under 8MB.";
        continue;
      }
      sellPhotos.push({ url: URL.createObjectURL(files[i]) });
    }
    input.value = "";
    setPhotoError(error);
    renderSellPreviews();
  });

  list.addEventListener("click", function (event) {
    var button = event.target.closest("button");
    if (!button || !button.hasAttribute("data-index")) return;
    var index = Number(button.getAttribute("data-index"));
    URL.revokeObjectURL(sellPhotos[index].url);
    sellPhotos.splice(index, 1);
    setPhotoError("");
    renderSellPreviews();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearFormErrors(form);
    var item = document.getElementById("item");
    var category = document.getElementById("category");
    var origin = document.getElementById("origin");
    var price = document.getElementById("price");
    var name = document.getElementById("contact-name");
    var email = document.getElementById("contact-email");
    var amount = Number(String(price.value).replace(/[$,\s]/g, ""));

    setFieldError(item, item.value.trim().length >= 2 ? "" : "Name the piece.");
    setFieldError(category, category.value ? "" : "Choose a category.");
    setFieldError(origin, origin.value.trim().length >= 2 ? "" : "Add a brand or origin.");
    setPhotoError(sellPhotos.length ? "" : "Add at least one photograph.");
    setFieldError(price, Number.isFinite(amount) && amount > 0 && amount <= 1000000 ? "" : "Enter an asking price above zero.");
    setFieldError(name, name.value.trim().length >= 2 ? "" : "Add a contact name.");
    setFieldError(email, isEmail(email.value) ? "" : "Enter a valid email.");

    if (!focusFirstInvalid(form)) {
      status.textContent = "Check the highlighted fields.";
      return;
    }

    var label = item.value.trim();
    form.hidden = true;
    success.hidden = false;
    document.getElementById("sell-success-copy").textContent =
      "“" + label + "” is noted on this device. Nothing was sent, and no offer was made.";
    success.focus();
  });

  document.getElementById("sell-reset").addEventListener("click", function () {
    form.reset();
    clearFormErrors(form);
    clearSellPhotos();
    status.textContent = "";
    success.hidden = true;
    form.hidden = false;
    document.getElementById("item").focus();
  });
}

initSell();
