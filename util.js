var GRADE_COPY = {
  A: "Mint",
  B: "Excellent",
  C: "Very good",
  D: "Good",
  E: "Fair",
  F: "Worn",
  New: "New"
};

function brandMark() {
  return String(BRAND.wordmark).toUpperCase();
}

function escapeHtml(value) {
  return String(value)
    .split("&").join("&amp;")
    .split("<").join("&lt;")
    .split(">").join("&gt;")
    .split('"').join("&quot;")
    .split("'").join("&#39;");
}

function money(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount);
}

function gradeLabel(grade) {
  if (grade === "New") return "New";
  return "Grade " + grade;
}

function lineLabel(line) {
  if (line === "archive") return "Archive";
  if (line === "retail") return "New retail";
  if (line === "original") return "Original";
  if (line === "collab") return "Collab";
  return line;
}

function displayName(product) {
  return String(product.name).split("HOUSE").join(brandMark());
}

function displayBrand(product) {
  if (product.line === "original") return brandMark();
  if (product.line === "collab") return brandMark() + " × " + product.brand;
  return product.brand;
}

function categoryName(slug) {
  var category = getCategory(slug);
  return category ? category.name : slug;
}

function isArchive(product) {
  return product.line === "archive";
}

function routeLabel(product) {
  if (product.route === "brand") return "Brand verified";
  if (product.route === "third-party") return "Third-party authenticated";
  return "";
}

function authBadgeMarkup(product) {
  if (!isArchive(product)) return '<span class="badge badge-new">New</span>';
  if (product.status === "Unverified") return '<span class="badge badge-open">Unverified</span>';
  return '<span class="badge badge-seal">Authenticated</span>';
}

function authCardLine(product) {
  if (!isArchive(product)) return "New";
  var parts = [];
  parts.push(product.status === "Unverified" ? "Unverified" : "Authenticated");
  if (routeLabel(product)) parts.push(routeLabel(product));
  parts.push("Grade " + product.grade);
  return parts.join(" · ");
}

function originCopy(product) {
  if (!isArchive(product)) {
    return "New " + lineLabel(product.line).toLowerCase() + " merchandise under " + displayBrand(product) + ". A sample release, not a real drop.";
  }
  if (product.status === "Unverified") {
    return "Unverified, origin not yet confirmed. The piece is still a commercial yes, and unverified does not mean fake.";
  }
  if (product.route === "brand") {
    return "Authenticated on the brand route: a direct house path, used here for the more valuable sample pieces.";
  }
  return "Authenticated on the third-party route by " + (product.authenticator || "a placeholder desk") + ".";
}

function gradeScaleMarkup(current) {
  var grades = ["A", "B", "C", "D", "E", "F"];
  var html = '<ol class="grades">';
  var i;
  for (i = 0; i < grades.length; i++) {
    var grade = grades[i];
    html += '<li class="' + (grade === current ? "is-current" : "") + '">';
    html += '<span class="g-letter">' + grade + "</span>";
    html += '<span class="g-name">' + GRADE_COPY[grade] + "</span>";
    html += "</li>";
  }
  html += "</ol>";
  html += '<p class="fine">A mint, B excellent, C very good, D good, E fair, F worn.</p>';
  return html;
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

function setFieldError(input, message) {
  var field = input.closest(".field");
  var slot = field ? field.querySelector(".error") : null;
  if (message) {
    input.setAttribute("aria-invalid", "true");
    if (slot) slot.textContent = message;
  } else {
    input.removeAttribute("aria-invalid");
    if (slot) slot.textContent = "";
  }
}

function focusFirstInvalid(form) {
  var invalid = form.querySelector("[aria-invalid='true']");
  if (invalid) invalid.focus();
  return !invalid;
}

function clearFormErrors(form) {
  var invalid = form.querySelectorAll("[aria-invalid='true']");
  var errors = form.querySelectorAll(".error");
  var i;
  for (i = 0; i < invalid.length; i++) invalid[i].removeAttribute("aria-invalid");
  for (i = 0; i < errors.length; i++) errors[i].textContent = "";
}
