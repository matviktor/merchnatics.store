function updateCartBadge() {
  var n = cartCount();
  var badges = document.querySelectorAll("[data-cart-count]");
  var i;
  for (i = 0; i < badges.length; i++) badges[i].textContent = String(n);
  var links = document.querySelectorAll("[data-nav='cart'], .cart-link");
  var label = "Cart, " + n + (n === 1 ? " item" : " items");
  for (i = 0; i < links.length; i++) links[i].setAttribute("aria-label", label);
}

function mountChrome() {
  var mark = brandMark();
  var page = document.body.dataset.page || "";
  var i;
  var cats = "";
  for (i = 0; i < CATEGORIES.length; i++) {
    var category = CATEGORIES[i];
    var houses = housesIn(category.slug);
    var brands = "";
    var b;
    for (b = 0; b < houses.length; b++) {
      brands += '<a href="shop.html?cat=' + encodeURIComponent(category.slug) + "&brand=" + encodeURIComponent(houses[b].name) + '">' + escapeHtml(houses[b].name) + "</a>";
    }
    var current = page === "shop" ? "" : "";
    cats +=
      '<div class="mega">' +
        '<a class="mega-link" data-nav="' + category.slug + '" href="shop.html?cat=' + encodeURIComponent(category.slug) + '"' + current + ">" + escapeHtml(category.name) + "</a>" +
        '<div class="mega-panel"><p class="mega-kicker">' + escapeHtml(category.name) + '</p><div class="mega-brands">' + brands + '</div><a class="mega-all" href="shop.html?cat=' + encodeURIComponent(category.slug) + '">Shop all ' + escapeHtml(category.name) + "</a></div>" +
      "</div>";
  }
  function topLink(key, href, label) {
    var current = page === key ? ' aria-current="page"' : "";
    return '<a data-nav="' + key + '" href="' + href + '"' + current + ">" + label + "</a>";
  }

  var header =
    '<a class="skip" href="#page">Skip to content</a>' +
    '<div class="ambient" aria-hidden="true"><div class="vignette"></div>' +
      '<svg class="grain" xmlns="http://www.w3.org/2000/svg"><filter id="film"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#film)"/></svg>' +
    "</div>" +
    '<div class="promo"><p>Sample storefront · Parody brands · Archive, retail, and the desk · Not a live market</p></div>' +
    '<header class="site-header">' +
      '<div class="header-main">' +
        '<a class="wordmark" href="index.html">' + escapeHtml(mark) + "</a>" +
        '<form class="search" action="shop.html" method="get" role="search">' +
          '<label class="sr-only" for="q">Search</label>' +
          '<input id="q" name="q" type="search" placeholder="Search parody merch" autocomplete="off">' +
          '<button type="submit">Search</button>' +
        "</form>" +
        '<div class="header-tools">' +
          '<a class="tool-link" href="account.html" data-nav="account">Account</a>' +
          '<a class="tool-link cart-link" href="cart.html" data-nav="cart">Cart <span data-cart-count>0</span></a>' +
          '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span class="nav-toggle-label">Menu</span></button>' +
        "</div>" +
      "</div>" +
      '<nav id="site-nav" class="cat-nav">' +
        cats +
        topLink("sell", "sell.html", "Sell to us") +
        topLink("originals", "originals.html", "Originals & Collabs") +
        topLink("b2b", "b2b.html", "B2B") +
        '<a class="nav-extra" href="authenticate.html">How we authenticate</a>' +
      "</nav>" +
    "</header>";

  var footer =
    '<footer class="site-footer"><div class="footer-inner">' +
      '<div class="footer-grid">' +
        '<div><p class="wordmark wordmark-sm">' + escapeHtml(mark) + "</p><p>A marketplace for parody merch. Pre-owned and graded, new from the houses, and a desk that helps brands make more.</p></div>" +
        '<div><p class="footer-label">Shop</p><ul class="footer-links">' +
          '<li><a href="shop.html">All merch</a></li>' +
          '<li><a href="shop.html?line=archive">Pre-owned</a></li>' +
          '<li><a href="shop.html?line=new">New</a></li>' +
          '<li><a href="originals.html">Originals &amp; Collabs</a></li>' +
        "</ul></div>" +
        '<div><p class="footer-label">Desk</p><ul class="footer-links">' +
          '<li><a href="sell.html">Sell to us</a></li>' +
          '<li><a href="b2b.html">B2B</a></li>' +
          '<li><a href="authenticate.html">How we authenticate</a></li>' +
          '<li><a href="account.html">Account</a></li>' +
          '<li><a href="cart.html">Cart</a></li>' +
        "</ul></div>" +
      "</div>" +
      '<p class="demo-note">Demo catalog: placeholder items. Parody brands.</p>' +
      '<p class="fine">Invented names and sample listings. Not affiliated with any real company. No order or inquiry is sent anywhere.</p>' +
    "</div></footer>";

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);

  var marks = document.querySelectorAll("[data-brand]");
  for (i = 0; i < marks.length; i++) marks[i].textContent = mark;
  var leaf = document.body.dataset.title || "";
  document.title = leaf ? leaf + " — " + mark : mark;
  var params = new URLSearchParams(location.search);
  var search = document.getElementById("q");
  if (search && params.get("q")) search.value = params.get("q");

  updateCartBadge();
  document.addEventListener("cart:change", function () {
    updateCartBadge();
  });

  var toggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("site-nav");
  function setNav(open) {
    siteNav.classList.toggle("is-open", open);
    toggle.classList.toggle("is-active", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.querySelector(".nav-toggle-label").textContent = open ? "Close" : "Menu";
    document.body.classList.toggle("nav-open", open);
  }
  toggle.addEventListener("click", function () {
    setNav(!siteNav.classList.contains("is-open"));
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      setNav(false);
      toggle.focus();
    }
  });
}

mountChrome();
