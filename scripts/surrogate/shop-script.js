/* Surrogate Funding shop: live mockups (SFArt in /surrogate-funding/merch-art.js), a cart with each
   item's picture, and checkout through /api/sf-order (prices are set on the server, not here). */
(function () {
  var A = window.SFArt;
  if (!A) return;
  var SIZES = ["S", "M", "L", "XL", "2XL", "3XL"];
  var P = [
    { id: "tee", name: "Stand-In Tee", price: 50, value: 28, designs: true, sides: true, sizes: SIZES,
      colors: ["black", "navy", "maroon", "forest", "heather", "bone", "white"],
      blurb: "Heavyweight, oversized and built to be worn. SURROGATE means one who stands in: Strength, Unity, Respect, Responsibility, Order, Guidance, Accountability, Trust, Empowerment. Five designs, seven colors." },
    { id: "polo", name: "Corner Polo", price: 100, value: 50, sizes: SIZES, colors: ["navy", "black", "white"],
      blurb: "A classic piqué polo with gold tipping on the collar and sleeves and the Foundation emblem embroidered in gold on the chest. Board meetings, church, Sunday dinner." },
    { id: "shorts", name: "Crossroads Shorts", price: 75, value: 40, sizes: SIZES, colors: ["navy", "black", "heather"],
      blurb: "Athletic shorts with a gold side stripe and the emblem on the leg. Named for our Crossroads mentoring circle." },
    { id: "cap", name: "Corner Cap", price: 50, value: 30, sizes: ["One size"], colors: ["navy", "black", "bone"],
      blurb: "A structured cap with the raised gold emblem on the front and a gold-trimmed brim. Adjustable, one size." },
    { id: "umbrella", name: "Covering Umbrella", price: 60, value: 35, sizes: ["One size"], colors: ["navy", "black", "maroon"],
      blurb: "A large wind-resistant umbrella with gold-tipped ribs, a gold-wrapped handle and the Foundation emblem on the canopy. Because covering someone is what a stand-in does." },
    { id: "kit", name: "Founders Kit", price: 300, value: 150, designs: true, sizes: SIZES,
      colors: ["black", "navy", "maroon", "forest", "heather", "bone", "white"], kit: true,
      blurb: "The whole set for founding supporters: the Stand-In Tee in your design and color, plus the navy Corner Polo, navy Crossroads Shorts and navy Corner Cap." }
  ];
  var byId = {}; P.forEach(function (p) { byId[p.id] = p; });
  var fmt = function (n) { return "$" + Number(n).toLocaleString("en-US"); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var state = {};
  P.forEach(function (p) { state[p.id] = { design: 1, color: p.colors[0], size: p.sizes.length > 1 ? "L" : p.sizes[0], side: "front" }; });
  var uid = 0;
  function art(item, s, side, bare) { return A.svg({ item: item === "kit" ? "tee" : item, design: s.design, color: s.color, side: side || s.side, uid: "u" + (++uid), label: byId[item].name }); }

  function card(p, i) {
    var s = state[p.id];
    var stage = p.kit
      ? '<div class="kitpics" id="st-' + p.id + '"></div>'
      : '<div class="stage" id="st-' + p.id + '"></div>';
    var flip = p.sides ? '' : '';
    var designs = p.designs ? '<div class="opt"><b>Design <span id="dn-' + p.id + '"></span></b><div class="chips designs" data-k="design" data-p="' + p.id + '">' +
      A.DESIGNS.map(function (d) { return '<button type="button" data-v="' + d.id + '" aria-pressed="' + (d.id === s.design) + '">' + d.id + '. ' + esc(d.name) + '<small>' + esc(d.note) + '</small></button>'; }).join("") + '</div></div>' : "";
    var colors = '<div class="opt"><b>Color <span id="cn-' + p.id + '">' + esc(A.COLORS[s.color].name) + '</span></b><div class="sw" data-k="color" data-p="' + p.id + '">' +
      p.colors.map(function (c) { var C = A.COLORS[c]; return '<button type="button" data-v="' + c + '" title="' + esc(C.name) + '" aria-label="' + esc(C.name) + '" aria-pressed="' + (c === s.color) + '" style="background:linear-gradient(135deg,' + C.c1 + ',' + C.c2 + ')"></button>'; }).join("") + '</div></div>';
    var sizes = p.sizes.length > 1 ? '<div class="opt"><b>Size</b><div class="chips" data-k="size" data-p="' + p.id + '">' +
      p.sizes.map(function (z) { return '<button type="button" data-v="' + z + '" aria-pressed="' + (z === s.size) + '">' + z + '</button>'; }).join("") + '</div></div>' : '<div class="opt"><b>Size <span>' + (p.id === "umbrella" ? "One size, large canopy" : "One size, adjustable") + '</span></b></div>';
    return '<article class="prod' + (i % 2 ? " flip" : "") + '" id="' + p.id + '">' +
      '<div class="stage-col">' + stage + '</div>' +
      '<div><p class="label">' + (p.kit ? "Founding supporters" : "Thank-you gear") + '</p><h2>' + esc(p.name) + '</h2><p class="blurb">' + esc(p.blurb) + '</p>' +
      designs + colors + sizes +
      '<div class="buy"><div class="amt">' + fmt(p.price) + '<small>Your gift · gear value ' + fmt(p.value) + '</small></div>' +
      '<button class="addbtn" type="button" data-add="' + p.id + '">Add to cart</button><span class="added" id="ad-' + p.id + '" aria-live="polite"></span></div>' +
      '</div></article>';
  }

  function draw(id) {
    var p = byId[id], s = state[id], el = document.getElementById("st-" + id);
    if (!el) return;
    if (p.kit) {
      el.innerHTML = ['<div class="stage">' + A.svg({ item: "tee", design: s.design, color: s.color, side: "back", uid: "k" + (++uid) }) + '</div>',
        '<div class="stage">' + A.svg({ item: "polo", color: "navy", uid: "k" + (++uid) }) + '</div>',
        '<div class="stage">' + A.svg({ item: "shorts", color: "navy", uid: "k" + (++uid) }) + '</div>',
        '<div class="stage">' + A.svg({ item: "cap", color: "navy", uid: "k" + (++uid) }) + '</div>'].join("");
    } else {
      el.innerHTML = art(id, s) + (p.sides ? '<div class="flipbtn" role="group" aria-label="View"><button type="button" data-side="front" aria-pressed="' + (s.side === "front") + '">Front</button><button type="button" data-side="back" aria-pressed="' + (s.side === "back") + '">Back</button></div>' : "");
    }
    var cn = document.getElementById("cn-" + id); if (cn) cn.textContent = A.COLORS[s.color].name;
    var dn = document.getElementById("dn-" + id); if (dn) dn.textContent = A.DESIGNS[s.design - 1].name;
  }

  var root = document.getElementById("products");
  root.innerHTML = P.map(card).join("");
  P.forEach(function (p) { draw(p.id); });
  // The Stand-In Tee starts on its back, where SURROGATE is spelled out.
  state.tee.side = "back"; draw("tee");

  root.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var side = b.getAttribute("data-side");
    if (side) { var pid = b.closest(".prod").id; state[pid].side = side; draw(pid); return; }
    var add = b.getAttribute("data-add");
    if (add) { addToCart(add); return; }
    var g = b.closest("[data-k]"); if (!g) return;
    var k = g.getAttribute("data-k"), id = g.getAttribute("data-p"), v = b.getAttribute("data-v");
    state[id][k] = k === "design" ? Number(v) : v;
    if (k === "design" && byId[id].sides) state[id].side = "back";
    g.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    if (k !== "size") draw(id);
  });

  // ---- cart
  var KEY = "sf-cart-v1", cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || "[]").filter(function (l) { return byId[l.item]; }); } catch (e) { cart = []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function detail(l) {
    var p = byId[l.item];
    return [p.designs ? "Design " + l.design + ": " + A.DESIGNS[l.design - 1].name : null, A.COLORS[l.color].name, l.size !== "One size" ? "Size " + l.size : null].filter(Boolean).join(" · ");
  }
  function addToCart(id) {
    var s = state[id], same = cart.filter(function (l) { return l.item === id && l.color === s.color && l.size === s.size && (l.design || 0) === (byId[id].designs ? s.design : 0); })[0];
    if (same) same.qty = Math.min(10, same.qty + 1);
    else cart.push({ item: id, design: byId[id].designs ? s.design : 0, color: s.color, size: s.size, qty: 1 });
    save(); renderCart();
    var ad = document.getElementById("ad-" + id); if (ad) { ad.textContent = "Added. "; setTimeout(function () { ad.textContent = ""; }, 2500); }
    try { window.gmTrack && window.gmTrack("merch-add", byId[id].name + " · " + detail(cart[cart.length - 1])); } catch (e) {}
    open();
  }
  var drawer = document.getElementById("drawer"), lines = document.getElementById("lines"), co = document.getElementById("checkout");
  function totals() {
    var t = 0, v = 0; cart.forEach(function (l) { t += byId[l.item].price * l.qty; v += byId[l.item].value * l.qty; }); return { t: t, v: v };
  }
  function renderCart() {
    var n = cart.reduce(function (a, l) { return a + l.qty; }, 0);
    document.getElementById("cartn").textContent = n;
    if (!cart.length) { lines.innerHTML = '<p class="empty">Your cart is empty. Pick a design and a color, then tap Add to cart.</p>'; co.hidden = true; return; }
    lines.innerHTML = cart.map(function (l, i) {
      var p = byId[l.item];
      var pic = A.svg({ item: l.item === "kit" ? "tee" : l.item, design: l.design || 1, color: l.color, side: p.designs ? "back" : "front", uid: "c" + (++uid) });
      return '<div class="line"><div class="thumb">' + pic + '</div><div><b>' + esc(p.name) + '</b><span class="d">' + esc(detail(l)) + (p.kit ? " · with navy polo, shorts and cap" : "") + '</span>' +
        '<div class="row"><button type="button" data-q="-1" data-i="' + i + '" aria-label="One fewer">−</button><span>' + l.qty + '</span><button type="button" data-q="1" data-i="' + i + '" aria-label="One more">+</button>' +
        '<button type="button" class="rm" data-rm="' + i + '">Remove</button><span class="p">' + fmt(p.price * l.qty) + '</span></div></div></div>';
    }).join("");
    var T = totals();
    document.getElementById("t-total").textContent = fmt(T.t);
    document.getElementById("t-value").textContent = fmt(T.v);
    document.getElementById("t-vs").textContent = "Your gift of " + fmt(T.t) + " includes gear valued at " + fmt(T.v) + ". Our 501(c)(3) status is pending, so gifts are not tax-deductible today. If the IRS recognizes the Foundation, only the part above the gear's value (" + fmt(T.t - T.v) + ") may be deductible.";
    co.hidden = false;
  }
  lines.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-rm")) cart.splice(Number(b.getAttribute("data-rm")), 1);
    else if (b.hasAttribute("data-q")) { var l = cart[Number(b.getAttribute("data-i"))]; l.qty = Math.max(0, Math.min(10, l.qty + Number(b.getAttribute("data-q")))); if (!l.qty) cart.splice(cart.indexOf(l), 1); }
    save(); renderCart();
  });
  var lastFocus = null;
  function open() { lastFocus = document.activeElement; drawer.classList.add("open"); document.body.style.overflow = "hidden"; drawer.querySelector(".x").focus(); }
  function close() { drawer.classList.remove("open"); document.body.style.overflow = ""; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  document.getElementById("cartfab").addEventListener("click", open);
  drawer.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && drawer.classList.contains("open")) close(); });

  // ---- checkout
  var form = document.getElementById("shipform"), err = document.getElementById("f-err"), btn = document.getElementById("paybtn"), done = document.getElementById("done");
  var t0 = 0;
  form.addEventListener("input", function () { if (!t0) t0 = Date.now(); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    err.textContent = "";
    if (!cart.length) return;
    var fd = new FormData(form), body = { items: cart, fill_ms: t0 ? Date.now() - t0 : 0 };
    fd.forEach(function (v, k) { body[k] = String(v); });
    btn.disabled = true; btn.textContent = "Booking your order…";
    fetch("/api/sf-order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (d) {
        if (!d || !d.ok) {
          var msgs = d && d.errors ? Object.keys(d.errors).map(function (k) { return d.errors[k]; }) : [d && d.error || "We couldn't book that. Please try again."];
          err.textContent = msgs.join(" "); btn.disabled = false; btn.textContent = "Check out securely with Square"; return;
        }
        try { window.gmTrack && window.gmTrack("merch-order", (d.code || "") + " " + fmt(d.total || 0)); } catch (x) {}
        cart = []; save(); renderCart(); co.hidden = false; form.hidden = true;
        var safeUrl = /^https:\/\/(square\.link|checkout\.square\.site|square\.link)\//.test(d.url || "") || /^https:\/\/[a-z0-9.-]+\.square\.site\//.test(d.url || "") ? d.url : "https://square.link/u/4jNLO1b2";
        if (d.enter) {
          done.innerHTML = '<div class="done"><b>Order ' + esc(d.code) + ' is booked.</b><p>On Square\'s secure page, enter <b>' + fmt(d.enter) + '</b> as your gift amount and put your order number <b>' + esc(d.code) + '</b> in the note.</p><p><a href="' + esc(safeUrl) + '">Pay ' + fmt(d.enter) + ' on Square →</a></p></div>';
        } else {
          done.innerHTML = '<div class="done"><b>Order ' + esc(d.code) + ' is booked.</b><p>Taking you to Square\'s secure checkout…</p><p><a href="' + esc(safeUrl) + '">Continue to Square →</a></p></div>';
          setTimeout(function () { location.href = safeUrl; }, 1200);
        }
      })
      .catch(function () { err.textContent = "No connection. Please try again."; btn.disabled = false; btn.textContent = "Check out securely with Square"; });
  });
  renderCart();

  // ---- the gift-vs-value ladder
  var max = 300;
  document.getElementById("ladder").innerHTML = P.map(function (p) {
    return '<div class="r"><span><b>' + esc(p.name) + '</b><br><small>gear value ' + fmt(p.value) + '</small></span><b>' + fmt(p.price) + '</b>' +
      '<div class="bar" style="width:' + (p.price / max * 100) + '%"><s style="width:' + (p.value / p.price * 100) + '%"></s><i style="width:' + ((p.price - p.value) / p.price * 100) + '%"></i></div></div>';
  }).join("");

  var ha = document.getElementById("hero-art");
  if (ha) ha.innerHTML = A.svg({ item: "tee", design: 1, color: "black", side: "back", bare: true, uid: "hero", label: "The SURROGATE Stand-In Tee, back" });

  var gv = document.getElementById("ggVid"), gb = document.getElementById("ggSound");
  if (gv && gb) gb.addEventListener("click", function () { gv.muted = false; gv.currentTime = 0; gv.controls = true; var pr = gv.play(); if (pr && pr.catch) pr.catch(function () {}); gb.hidden = true; try { window.gmTrack && window.gmTrack("video_sound", "gift-gear"); } catch (e) {} });

  if (/[?&]thanks=1/.test(location.search)) document.getElementById("shop-thanks").hidden = false;
})();
