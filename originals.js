function renderLine(line, mountId) {
  var list = [];
  var i;
  for (i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i].line === line) list.push(PRODUCTS[i]);
  }
  var html = "";
  for (i = 0; i < list.length; i++) html += cardMarkup(list[i], i + 1);
  document.getElementById(mountId).innerHTML = html || "<p>None in this sample set.</p>";
}

renderLine("original", "house-grid");
renderLine("collab", "collab-grid");
