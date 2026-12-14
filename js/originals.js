function renderExamples() {
  var list = [];
  var i;
  for (i = 0; i < PRODUCTS.length; i++) {
    var line = PRODUCTS[i].line;
    if (line === "retail" || line === "original" || line === "collab") list.push(PRODUCTS[i]);
    if (list.length === 8) break;
  }
  var html = "";
  for (i = 0; i < list.length; i++) html += cardMarkup(list[i]);
  document.getElementById("examples").innerHTML = html || "<p>Examples will be listed here.</p>";
}

renderExamples();
