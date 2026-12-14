function photoTag(product, className) {
  return '<img class="' + (className || "photo") + '" src="' + product.image + '" alt="' + escapeHtml(displayName(product) + ", " + displayBrand(product)) + '">';
}

function cardMarkup(product) {
  var grade = isArchive(product) ? '<span class="grade-chip">Grade ' + escapeHtml(product.grade) + "</span>" : "";
  return (
    '<article class="card">' +
      '<a class="card-link" href="product.html?id=' + encodeURIComponent(product.id) + '">' +
        '<div class="card-photo">' + photoTag(product) + authBadgeMarkup(product) + grade + "</div>" +
        '<p class="card-brand">' + escapeHtml(displayBrand(product)) + "</p>" +
        "<h3>" + escapeHtml(displayName(product)) + "</h3>" +
        '<p class="card-auth">' + escapeHtml(authCardLine(product)) + "</p>" +
        '<p class="card-price">' + money(product.price) + "</p>" +
      "</a>" +
    "</article>"
  );
}
