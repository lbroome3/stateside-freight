/* Surrogate Funding merch mockups, drawn live as SVG so a color swatch changes the garment
   in front of the buyer (Lewis, 12/12: "it changes before their eyes").
   SFArt.svg({item, design, color, side, uid}) -> SVG markup string.
   Items: tee (designs 1-5), polo, shorts, cap, umbrella. Logos load from /surrogate-funding/media/. */
(function (root) {
  var EMB = "/surrogate-funding/media/emblem.png", LOCK = "/surrogate-funding/media/lockup-gold.png";
  var GOLD = "#d4a744", GOLD2 = "#f0cf7a", NAVY = "#122047", CREAM = "#efe9dc";
  var COLORS = {
    black:   { name: "Black",        c1: "#2a2a2c", c2: "#0b0b0c", rib: "#262628", dark: true },
    navy:    { name: "Navy",         c1: "#1b2d63", c2: "#0a1430", rib: "#0b1533", dark: true },
    maroon:  { name: "Maroon",       c1: "#5e1f2b", c2: "#2e0b12", rib: "#3a1019", dark: true },
    forest:  { name: "Forest",       c1: "#1f4a37", c2: "#0b2318", rib: "#11301f", dark: true },
    heather: { name: "Heather gray", c1: "#a9abb1", c2: "#6d7078", rib: "#8b8d94", dark: false },
    bone:    { name: "Bone",         c1: "#ece6d9", c2: "#bdb5a4", rib: "#d6cfbf", dark: false },
    white:   { name: "White",        c1: "#fbfbfa", c2: "#d2d2d0", rib: "#e6e6e4", dark: false }
  };
  var VALUES = ["Strength", "Unity", "Respect", "Responsibility", "Order", "Guidance", "Accountability", "Trust", "Empowerment"];
  var DESIGNS = [
    { id: 1, name: "The Spine", note: "I Stand In. on the chest, SURROGATE down the back" },
    { id: 2, name: "Varsity", note: "Arched collegiate SURROGATE, I Stand In. on the back" },
    { id: 3, name: "Elements", note: "Nine values as periodic-table tiles" },
    { id: 4, name: "Sunrise", note: "Vertical SURROGATE, sunrise and crossroads on the back" },
    { id: 5, name: "Definition", note: "sur\u00b7ro\u00b7gate: one who stands in for another" }
  ];

  function ink(c) { // accent, body text
    return c.dark ? { a: GOLD, b: CREAM, line: GOLD } : { a: "#a67a22", b: NAVY, line: "#a67a22" };
  }

  function defs(u, c) {
    return '<defs>' +
      '<radialGradient id="' + u + 'bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#f7f5f0"/><stop offset="1" stop-color="#d8d4ca"/></radialGradient>' +
      '<radialGradient id="' + u + 'fl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + u + 'cl" x1="0" x2="1"><stop offset="0" stop-color="' + c.c2 + '"/><stop offset=".22" stop-color="' + c.c1 + '"/><stop offset=".55" stop-color="' + c.c1 + '"/><stop offset=".85" stop-color="' + c.c2 + '"/><stop offset="1" stop-color="' + c.c2 + '"/></linearGradient>' +
      '<linearGradient id="' + u + 'tp" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>' +
      '<linearGradient id="' + u + 'gd" x1="0" x2="1"><stop offset="0" stop-color="#b8892c"/><stop offset=".5" stop-color="' + GOLD2 + '"/><stop offset="1" stop-color="#b8892c"/></linearGradient>' +
      '<filter id="' + u + 'sf"><feGaussianBlur stdDeviation="14"/></filter>' +
      '<filter id="' + u + 'st"><feDropShadow dx="0" dy="2" stdDeviation="1.4" flood-color="#000" flood-opacity=".55"/></filter>' +
      '</defs>';
  }

  var BOX = "M515,200 C552,238 648,238 685,200 L830,232 C900,262 960,330 1010,470 L900,520 L842,452 L846,1020 Q600,1040 354,1020 L358,452 L300,520 L190,470 C240,330 300,262 370,232 Z";
  var BOX_BACK = BOX.replace("C552,238 648,238 685,200", "C552,214 648,214 685,200");
  var POLO = "M520,212 C556,252 644,252 680,212 L802,244 L968,372 L898,486 L806,432 L814,1012 Q600,1030 386,1012 L394,432 L302,486 L232,372 L398,244 Z";

  function cloth(u, d, seams, hem) {
    return '<clipPath id="' + u + 'cp"><path d="' + d + '"/></clipPath>' +
      '<path d="' + d + '" fill="#000" opacity=".25" transform="translate(10,16)" filter="url(#' + u + 'sf)"/>' +
      '<path d="' + d + '" fill="url(#' + u + 'cl)"/>' +
      '<g clip-path="url(#' + u + 'cp)">' +
      '<rect width="1200" height="1200" fill="url(#' + u + 'tp)"/>' +
      '<path d="M470,560 C520,700 500,860 520,1010" stroke="#000" stroke-opacity=".2" stroke-width="34" fill="none" filter="url(#' + u + 'sf)"/>' +
      '<path d="M760,520 C720,680 740,860 700,1010" stroke="#000" stroke-opacity=".16" stroke-width="30" fill="none" filter="url(#' + u + 'sf)"/>' +
      '<path d="M610,560 C640,700 620,860 640,1010" stroke="#fff" stroke-opacity=".07" stroke-width="40" fill="none" filter="url(#' + u + 'sf)"/>' +
      '<path d="' + seams + '" stroke="#000" stroke-opacity=".3" stroke-width="3" fill="none"/>' +
      '<path d="' + hem + '" stroke="#000" stroke-opacity=".35" stroke-width="2.5" stroke-dasharray="7 6" fill="none"/>' +
      '</g>';
  }
  function boxTee(u, back) {
    return cloth(u, back ? BOX_BACK : BOX, "M370,232 C362,330 358,400 358,452 M830,232 C838,330 842,400 842,452", "M354,1006 Q600,1026 846,1006");
  }
  function img(h, x, y, w, hh) { return '<image href="' + h + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + (hh || w) + '"/>'; }
  function stitch(u, x, y, w) { return '<g filter="url(#' + u + 'st)">' + img(EMB, x, y, w) + '</g>'; }
  function T(x, y, s, fill, txt, extra) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" fill="' + fill + '" ' + (extra || "") + '>' + txt + '</text>';
  }
  var ANTON = 'font-family="Anton, Impact, sans-serif"', SANS = 'font-family="Instrument Sans, Arial, sans-serif" font-weight="600"',
      BOD = 'font-family="Bodoni Moda, Georgia, serif"', VAR = 'font-family="Graduate, Georgia, serif"';

  function tee(u, c, design, back, print) {
    var k = ink(c), a = k.a, b = k.b, out = print ? "" : boxTee(u, back);
    if (!print) out += back
      ? '<path d="M511,202 C552,222 648,222 689,202" stroke="' + c.rib + '" stroke-width="14" fill="none"/>'
      : '<path d="M511,202 C552,262 648,262 689,202" stroke="' + c.rib + '" stroke-width="20" fill="none"/>';
    var i, y, x, s = "";

    if (design === 1 && !back) {
      s = img(EMB, 676, 318, 60) + T(706, 420, 40, a, "I STAND IN.", ANTON + ' text-anchor="middle" textLength="150" lengthAdjust="spacingAndGlyphs"');
    } else if (design === 1) {
      s = img(EMB, 568, 236, 64);
      for (i = 0; i < 9; i++) {
        y = 380 + i * 76;
        s += T(470, y, 86, a, VALUES[i][0], ANTON + ' text-anchor="middle"') + T(508, y - 12, 40, b, VALUES[i].slice(1).toUpperCase(), ANTON + ' letter-spacing="2"');
      }
      s += '<rect x="430" y="1028" width="0" height="0"/>';
    } else if (design === 2 && !back) {
      s = (print ? '' : '<path d="M511,208 C552,268 648,268 689,208" stroke="' + a + '" stroke-width="5" fill="none"/>') +
        '<path id="' + u + 'arc" d="M370,480 Q600,300 830,480" fill="none"/>' +
        '<text ' + VAR + ' font-size="60" fill="' + a + '" stroke="' + (c.dark ? CREAM : NAVY) + '" stroke-width="5" paint-order="stroke" letter-spacing="1"><textPath href="#' + u + 'arc" startOffset="50%" text-anchor="middle">SURROGATE</textPath></text>' +
        img(EMB, 535, 455, 130) +
        '<g ' + VAR + ' font-size="30" fill="' + b + '" text-anchor="middle"><text x="465" y="540">EST.</text><text x="735" y="540">2026</text></g>' +
        T(600, 640, 30, a, "SOUTH CAROLINA", VAR + ' text-anchor="middle" letter-spacing="4"');
    } else if (design === 2) {
      s = '<g ' + VAR + ' text-anchor="middle" fill="' + a + '" stroke="' + (c.dark ? CREAM : NAVY) + '" stroke-width="6" paint-order="stroke"><text x="600" y="400" font-size="96">I STAND</text><text x="600" y="510" font-size="120">IN.</text></g>';
      for (i = 0; i < 9; i++) {
        x = [460, 600, 740][i % 3]; y = 600 + Math.floor(i / 3) * 70;
        s += '<text ' + VAR + ' text-anchor="middle" x="' + x + '" y="' + y + '"><tspan fill="' + a + '" font-size="34">' + VALUES[i][0] + '</tspan><tspan x="' + x + '" dy="26" font-size="18" fill="' + b + '">' + VALUES[i].toUpperCase() + '</tspan></text>';
      }
      s += T(600, 860, 22, a, "SURROGATE FUNDING FOUNDATION", VAR + ' text-anchor="middle" letter-spacing="3"');
    } else if (design === 3) {
      var tile = function (x, y, w, n, l, word) {
        return '<g transform="translate(' + x + ',' + y + ')"><rect width="' + w + '" height="' + w + '" rx="6" fill="' + NAVY + '" stroke="' + GOLD + '" stroke-width="3"/>' +
          T(12, 24, 15, GOLD, n, SANS) + T(w / 2, w * 0.64, w * 0.5, GOLD, l, ANTON + ' text-anchor="middle"') +
          T(w / 2, w * 0.87, word.length > 11 ? 12 : 14, CREAM, word, SANS + ' text-anchor="middle"') + '</g>';
      };
      if (!back) {
        s = tile(650, 320, 112, 1, "S", "Strength") + T(706, 462, 20, c.dark ? GOLD : NAVY, "SURROGATE", ANTON + ' text-anchor="middle" letter-spacing="4"');
      } else {
        s = T(600, 330, 62, c.dark ? GOLD : NAVY, "SURROGATE", ANTON + ' text-anchor="middle" textLength="420" lengthAdjust="spacing"');
        for (i = 0; i < 9; i++) s += tile(393 + (i % 3) * 144, 362 + Math.floor(i / 3) * 144, 132, i + 1, VALUES[i][0], VALUES[i]);
        s += T(600, 840, 20, c.dark ? CREAM : NAVY, "THE ELEMENTS OF A STAND-IN", SANS + ' text-anchor="middle" letter-spacing="5"');
      }
    } else if (design === 4 && !back) {
      s = '<text transform="translate(452,300) rotate(90)" ' + ANTON + ' font-size="120" fill="' + a + '" textLength="660" lengthAdjust="spacingAndGlyphs">SURROGATE</text>' +
        '<g ' + SANS + ' fill="' + b + '" font-size="20" letter-spacing="3"><text x="590" y="340">STAND IN.</text><text x="590" y="370">SHOW UP.</text><text x="590" y="400">BRING HIM HOME.</text></g>' + img(EMB, 590, 430, 70);
    } else if (design === 4) {
      s = '<g stroke="' + a + '" stroke-width="5" stroke-linecap="round">';
      for (i = 0; i < 19; i++) {
        var ang = Math.PI * (i / 18), r2 = 200 + (i % 2) * 40;
        s += '<line x1="' + (600 - Math.cos(ang) * 120) + '" y1="' + (470 - Math.sin(ang) * 120) + '" x2="' + (600 - Math.cos(ang) * r2) + '" y2="' + (470 - Math.sin(ang) * r2) + '"/>';
      }
      s += '</g><path d="M500,470 A100,100 0 0 1 700,470 Z" fill="' + a + '"/><line x1="380" y1="472" x2="820" y2="472" stroke="' + a + '" stroke-width="4"/>' +
        '<g stroke="' + a + '" stroke-width="3" opacity=".7"><line x1="600" y1="476" x2="600" y2="930"/><line x1="590" y1="476" x2="420" y2="930"/><line x1="610" y1="476" x2="780" y2="930"/></g>';
      for (i = 0; i < 9; i++) {
        var left = i % 2 === 0; y = 540 + i * 42;
        s += '<text ' + ANTON + ' font-size="34" x="' + (left ? 580 : 620) + '" y="' + y + '" text-anchor="' + (left ? "end" : "start") + '" fill="' + b + '"><tspan fill="' + a + '">' + VALUES[i][0] + '</tspan>' + VALUES[i].slice(1).toUpperCase() + '</text>';
      }
    } else if (design === 5 && !back) {
      s = '<g ' + BOD + '>' + T(410, 390, 82, a, "sur\u00b7ro\u00b7gate", 'font-style="italic" font-weight="700"') +
        T(414, 436, 24, b, "/\u02c8s\u0259r\u00b7\u0259\u00b7\u0261\u0259t/  noun", 'font-style="italic"') + '<rect x="414" y="460" width="372" height="2" fill="' + a + '"/>' +
        T(414, 506, 30, b, "One who stands in") + T(414, 546, 30, b, "for another.") + '</g>' +
        T(414, 600, 20, a, "SEE ALSO: YOU.", SANS + ' letter-spacing="3"');
    } else if (design === 5) {
      s = T(600, 345, 58, a, "We stand in.", BOD + ' text-anchor="middle" font-style="italic" font-weight="700"');
      for (i = 0; i < 9; i++) {
        y = 420 + i * 56;
        s += T(470, y, 50, a, VALUES[i][0], BOD + ' text-anchor="middle" font-weight="700"') +
          '<line x1="505" y1="' + (y - 14) + '" x2="530" y2="' + (y - 14) + '" stroke="' + a + '" stroke-width="2"/>' +
          T(544, y - 4, 22, b, VALUES[i].toUpperCase(), SANS + ' letter-spacing="4"');
      }
      s += img(EMB, 572, 920, 56);
    }
    return out + s;
  }

  function polo(u, c) {
    var k = ink(c), dk = c.dark;
    var s = cloth(u, POLO, "M398,244 L394,432 M802,244 L806,432", "M386,1000 Q600,1018 814,1000");
    s += '<path d="M968,372 L898,486" stroke="url(#' + u + 'gd)" stroke-width="12"/><path d="M232,372 L302,486" stroke="url(#' + u + 'gd)" stroke-width="12"/>';
    s += '<path d="M572,236 L572,470 Q600,482 628,470 L628,236 Z" fill="' + c.c2 + '" stroke="#000" stroke-opacity=".35" stroke-width="2"/><path d="M600,240 L600,476" stroke="#000" stroke-opacity=".3" stroke-width="2"/>';
    [300, 365, 430].forEach(function (y) { s += '<circle cx="600" cy="' + y + '" r="10" fill="' + (dk ? "#e9dcc0" : NAVY) + '" stroke="#8a6a2e" stroke-width="2"/>'; });
    s += '<path d="M520,212 C540,190 660,190 680,212 L690,228 C650,214 550,214 510,228 Z" fill="' + c.c2 + '"/>' +
      '<path d="M512,214 L470,330 L590,292 L600,250 C580,246 548,236 520,212 Z" fill="' + c.c1 + '" stroke="#000" stroke-opacity=".45" stroke-width="3"/>' +
      '<path d="M688,214 L730,330 L610,292 L600,250 C620,246 652,236 680,212 Z" fill="' + c.c1 + '" stroke="#000" stroke-opacity=".45" stroke-width="3"/>' +
      '<path d="M478,318 L586,284" stroke="url(#' + u + 'gd)" stroke-width="7"/><path d="M722,318 L614,284" stroke="url(#' + u + 'gd)" stroke-width="7"/>';
    return s + stitch(u, 665, 330, 120);
  }

  function shorts(u, c) {
    var S = "M372,300 L828,300 L838,380 L888,868 Q760,892 628,880 L600,590 L572,880 Q440,892 312,868 L362,380 Z";
    var s = '<clipPath id="' + u + 'cp"><path d="' + S + '"/></clipPath>' +
      '<path d="' + S + '" fill="#000" opacity=".25" transform="translate(10,16)" filter="url(#' + u + 'sf)"/>' +
      '<path d="' + S + '" fill="url(#' + u + 'cl)"/><g clip-path="url(#' + u + 'cp)"><rect width="1200" height="1200" fill="url(#' + u + 'tp)"/>' +
      '<rect x="360" y="300" width="480" height="82" fill="' + c.c2 + '"/><path d="M362,382 L838,382" stroke="#000" stroke-opacity=".45" stroke-width="3"/>' +
      '<path d="M366,395 L316,860" stroke="url(#' + u + 'gd)" stroke-width="16"/><path d="M834,395 L884,860" stroke="url(#' + u + 'gd)" stroke-width="16"/>' +
      '<path d="M600,382 L600,590" stroke="#000" stroke-opacity=".3" stroke-width="3"/>' +
      '<path d="M470,620 C480,720 470,800 480,870 M730,620 C720,720 730,800 720,870" stroke="#000" stroke-opacity=".18" stroke-width="26" fill="none" filter="url(#' + u + 'sf)"/>' +
      '<path d="M318,850 Q440,872 570,862 M630,862 Q760,872 882,850" stroke="#000" stroke-opacity=".35" stroke-width="2.5" stroke-dasharray="7 6" fill="none"/></g>' +
      '<path d="M585,382 C575,430 560,470 548,500 M615,382 C625,430 640,470 652,500" stroke="' + (c.dark ? "#e9dcc0" : NAVY) + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
    return s + stitch(u, 410, 700, 120);
  }

  function cap(u, c) {
    var D = "M310,700 C310,340 890,340 890,700 Z", B = "M282,700 Q600,640 918,700 Q990,760 900,830 Q600,910 300,830 Q210,760 282,700 Z";
    return '<path d="' + D + '" fill="#000" opacity=".22" transform="translate(10,20)" filter="url(#' + u + 'sf)"/>' +
      '<clipPath id="' + u + 'cp"><path d="' + D + '"/></clipPath><path d="' + D + '" fill="url(#' + u + 'cl)"/>' +
      '<g clip-path="url(#' + u + 'cp)"><rect width="1200" height="1200" fill="url(#' + u + 'tp)"/>' +
      '<path d="M600,425 C470,450 400,560 380,700 M600,425 C730,450 800,560 820,700 M600,425 L600,700" stroke="#000" stroke-opacity=".4" stroke-width="3" fill="none"/>' +
      [[470, 500], [730, 500], [420, 600], [780, 600]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#000" opacity=".5"/>'; }).join("") + '</g>' +
      '<ellipse cx="600" cy="427" rx="26" ry="12" fill="' + c.c2 + '" stroke="#000" stroke-opacity=".4" stroke-width="2"/>' +
      '<path d="' + B + '" fill="#000" opacity=".25" transform="translate(8,18)" filter="url(#' + u + 'sf)"/>' +
      '<path d="' + B + '" fill="' + c.c1 + '"/><path d="' + B + '" fill="url(#' + u + 'tp)"/>' +
      '<path d="M300,830 Q600,910 900,830" stroke="url(#' + u + 'gd)" stroke-width="9" fill="none"/>' +
      '<path d="M318,812 Q600,884 882,812 M336,794 Q600,860 864,794" stroke="#000" stroke-opacity=".3" stroke-width="2" stroke-dasharray="6 6" fill="none"/>' +
      '<path d="M282,700 Q600,640 918,700" stroke="#000" stroke-opacity=".5" stroke-width="4" fill="none"/>' +
      stitch(u, 490, 470, 220);
  }

  function umbrella(u, c) {
    var top = [600, 250], ends = [], i, s = "", base = 640;
    for (i = 0; i <= 8; i++) ends.push([180 + i * 105, base + (i === 0 || i === 8 ? 0 : 0)]);
    // canopy outline: dome top, then scallops back from right to left
    var back = "";
    for (i = 8; i > 0; i--) back += " Q" + (ends[i - 1][0] + 52) + "," + (base - 38) + " " + ends[i - 1][0] + "," + base;
    var canopy = "M180,640 C200,380 400,250 600,250 C800,250 1000,380 1020,640" + back + " Z";
    s += '<path d="' + canopy + '" fill="#000" opacity=".22" transform="translate(12,24)" filter="url(#' + u + 'sf)"/>';
    s += '<clipPath id="' + u + 'cp"><path d="' + canopy + '"/></clipPath><g clip-path="url(#' + u + 'cp)"><rect width="1200" height="1200" fill="' + c.c2 + '"/>';
    for (i = 0; i < 8; i++) {
      s += '<path d="M600,250 L' + (i === 0 ? -400 : 600 + (ends[i][0] - 600) * 2.4) + ',1100 L' + (i === 7 ? 1600 : 600 + (ends[i + 1][0] - 600) * 2.4) + ',1100 Z" fill="' + (i % 2 ? c.c2 : c.c1) + '"/>';
    }
    s += '<rect width="1200" height="1200" fill="url(#' + u + 'tp)"/>';
    for (i = 1; i < 8; i++) s += '<path d="M600,250 Q' + ((600 + ends[i][0]) / 2 + (ends[i][0] - 600) * 0.12) + ',400 ' + ends[i][0] + ',' + base + '" stroke="#000" stroke-opacity=".3" stroke-width="3" fill="none"/>';
    s += '</g>';
    var trim = "M180,640";
    for (i = 0; i < 8; i++) trim += " Q" + (ends[i][0] + 52) + "," + (base - 38) + " " + ends[i + 1][0] + "," + base;
    s += '<path d="' + trim + '" stroke="url(#' + u + 'gd)" stroke-width="10" fill="none" stroke-linejoin="round"/>';
    for (i = 0; i <= 8; i++) s += '<circle cx="' + ends[i][0] + '" cy="' + base + '" r="7" fill="url(#' + u + 'gd)"/>';
    s += '<path d="M600,250 L600,212" stroke="url(#' + u + 'gd)" stroke-width="10" stroke-linecap="round"/><circle cx="600" cy="206" r="10" fill="url(#' + u + 'gd)"/>';
    s += '<path d="M600,600 L600,960 C600,1030 690,1030 690,970" stroke="#1b1b1d" stroke-width="18" fill="none" stroke-linecap="round"/>';
    s += '<path d="M600,880 L600,960 C600,1030 690,1030 690,970" stroke="url(#' + u + 'gd)" stroke-width="20" fill="none" stroke-linecap="round"/>';
    s += stitch(u, 520, 360, 160);
    s += T(600, 586, 26, c.dark ? GOLD : NAVY, "SURROGATE FUNDING", 'font-family="Instrument Sans, Arial, sans-serif" font-weight="600" text-anchor="middle" letter-spacing="5"');
    return s;
  }

  var n = 0;
  function svg(o) {
    var u = "m" + (o.uid || ++n) + "_", c = COLORS[o.color] || COLORS.black, body;
    if (o.item === "polo") body = polo(u, c);
    else if (o.item === "shorts") body = shorts(u, c);
    else if (o.item === "cap") body = cap(u, c);
    else if (o.item === "umbrella") body = umbrella(u, c);
    else body = tee(u, c, Number(o.design) || 1, o.side === "back", !!o.print);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200" role="img" aria-label="' + (o.label || "Surrogate Funding merch") + '">' + defs(u, c) +
      (o.bare || o.print ? "" : '<rect width="1200" height="1200" fill="url(#' + u + 'bg)"/><ellipse cx="600" cy="1085" rx="380" ry="42" fill="url(#' + u + 'fl)"/>') + body + '</svg>';
  }
  var api = { svg: svg, COLORS: COLORS, DESIGNS: DESIGNS, VALUES: VALUES };
  if (typeof module !== "undefined") module.exports = api; else root.SFArt = api;
})(this);
