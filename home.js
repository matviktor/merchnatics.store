var SLIDES = [
  { id: "koka-jacket", kicker: "Food & Drinks", title: "The cola jacket", text: "Koka-Kolo track layer. Pre-owned, brand route, grade A." },
  { id: "mercator-sneaker", kicker: "Automotive", title: "Motor-house court shoe", text: "Mercator sneakers. A parody marque, authenticated on the brand route." },
  { id: "nfll-jersey", kicker: "Sports", title: "League jersey", text: "NFLL home shirt. Valuable pieces take the direct brand route." },
  { id: "mcdan-jacket", kicker: "Food & Drinks", title: "Counter varsity", text: "McDanold's varsity. Gold letters, no real arches." }
];

function initHome() {
  var hero = document.getElementById("hero");
  var slides = "";
  var dots = "";
  var i;
  for (i = 0; i < SLIDES.length; i++) {
    var product = getProduct(SLIDES[i].id);
    slides +=
      '<article class="slide' + (i === 0 ? " is-on" : "") + '" data-slide="' + i + '">' +
        '<div class="slide-copy">' +
          '<p class="kicker">' + escapeHtml(SLIDES[i].kicker) + "</p>" +
          "<h2>" + escapeHtml(SLIDES[i].title) + "</h2>" +
          "<p>" + escapeHtml(SLIDES[i].text) + "</p>" +
          '<a class="btn btn-fill" href="product.html?id=' + encodeURIComponent(product.id) + '">Shop this piece</a>' +
        "</div>" +
        '<a class="slide-photo" href="product.html?id=' + encodeURIComponent(product.id) + '">' + photoTag(product) + "</a>" +
      "</article>";
    dots += '<button type="button" class="dot' + (i === 0 ? " is-on" : "") + '" data-go="' + i + '" aria-label="Slide ' + (i + 1) + '"></button>';
  }
  hero.innerHTML =
    '<div class="slides">' + slides + "</div>" +
    '<div class="slide-ui"><button type="button" class="slide-btn" data-dir="-1" aria-label="Previous slide">Prev</button>' +
    '<div class="dots">' + dots + "</div>" +
    '<button type="button" class="slide-btn" data-dir="1" aria-label="Next slide">Next</button></div>';

  var index = 0;
  function show(n) {
    index = (n + SLIDES.length) % SLIDES.length;
    var nodes = hero.querySelectorAll(".slide");
    var marks = hero.querySelectorAll(".dot");
    var s;
    for (s = 0; s < nodes.length; s++) {
      nodes[s].classList.toggle("is-on", s === index);
      marks[s].classList.toggle("is-on", s === index);
    }
  }
  hero.addEventListener("click", function (event) {
    var dir = event.target.getAttribute && event.target.getAttribute("data-dir");
    var go = event.target.getAttribute && event.target.getAttribute("data-go");
    if (dir) show(index + Number(dir));
    if (go !== null && go !== undefined && event.target.classList.contains("dot")) show(Number(go));
  });
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(function () { show(index + 1); }, 6500);
  }

  var brandHtml = "";
  for (i = 0; i < HOUSES.length; i++) {
    var house = HOUSES[i];
    brandHtml +=
      '<a class="brand-tile" href="shop.html?cat=' + encodeURIComponent(house.category) + "&brand=" + encodeURIComponent(house.name) + '">' +
        "<strong>" + escapeHtml(house.name) + "</strong>" +
        "<span>" + escapeHtml(getCategory(house.category).name) + "</span>" +
      "</a>";
  }
  document.getElementById("brands").innerHTML = brandHtml;

  var featured = [];
  for (i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].featured) featured.push(PRODUCTS[i]);
  var grid = "";
  for (i = 0; i < featured.length; i++) grid += cardMarkup(featured[i]);
  document.getElementById("featured").innerHTML = grid;

  var tiles = "";
  for (i = 0; i < CATEGORIES.length; i++) {
    var category = CATEGORIES[i];
    var count = 0;
    var p;
    for (p = 0; p < PRODUCTS.length; p++) if (PRODUCTS[p].category === category.slug) count += 1;
    tiles +=
      '<a class="cat-tile" href="shop.html?cat=' + encodeURIComponent(category.slug) + '">' +
        "<h3>" + escapeHtml(category.name) + "</h3>" +
        "<p>" + escapeHtml(categoryBrands(category.slug).join(" · ")) + "</p>" +
        '<span class="cat-count">' + count + " pieces</span>" +
      "</a>";
  }
  document.getElementById("categories").innerHTML = tiles;
}

initHome();
