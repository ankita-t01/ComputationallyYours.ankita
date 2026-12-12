// Computationally Yours · the pen
// A small drawing API in millimetres that produces SVG in the browser and Node.

// ---------- chance ----------
function hashSeed(seed) {
  var s = String(seed), h = 1779033703 ^ s.length;
  for (var i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  return h >>> 0;
}

export function rng(seed) {
  var a = hashSeed(seed);
  function next() {
    a = (a + 0x6d2b79f5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  return {
    random: next,
    range: function (lo, hi) { return lo + (hi - lo) * next(); },
    int: function (lo, hi) { return Math.floor(lo + (hi - lo + 1) * next()); },
    pick: function (list) { return list[Math.floor(next() * list.length)]; },
    chance: function (p) { return next() < p; },
    gauss: function (mean, sd) {
      var u = 1 - next(), v = next();
      return (mean || 0) + (sd || 1) * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    }
  };
}

function n(x) { return Math.round(x * 1000) / 1000; }
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

export function createPen(width, height) {
  var items = [], state = { stroke: "#111110", weight: 0.35, fill: "none", layer: "ink" };
  function attrs() {
    return 'stroke="' + esc(state.stroke) + '" stroke-width="' + n(state.weight) + '" fill="' + esc(state.fill) + '"';
  }
  function add(svg) { items.push({ layer: state.layer, svg: svg }); }
  return {
    width: width, height: height,
    stroke: function (c) { state.stroke = c; return this; },
    weight: function (mm) { state.weight = mm; return this; },
    fill: function (c) { state.fill = c || "none"; return this; },
    layer: function (name) { state.layer = name; return this; },
    line: function (x1, y1, x2, y2) { add('<line x1="' + n(x1) + '" y1="' + n(y1) + '" x2="' + n(x2) + '" y2="' + n(y2) + '" ' + attrs() + "/>"); return this; },
    polyline: function (pts, closed) {
      if (!pts || pts.length < 2) return this;
      var d = pts.map(function (p) { return n(p[0]) + "," + n(p[1]); }).join(" ");
      add("<" + (closed ? "polygon" : "polyline") + ' points="' + d + '" ' + attrs() + "/>"); return this;
    },
    circle: function (x, y, r) { add('<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" ' + attrs() + "/>"); return this; },
    rect: function (x, y, w, h) { add('<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" ' + attrs() + "/>"); return this; },
    path: function (d) { add('<path d="' + esc(d) + '" ' + attrs() + "/>"); return this; },
    count: function () { return items.length; },
    toSVG: function (opts) {
      opts = opts || {};
      var layers = [], by = {};
      items.forEach(function (it) { if (!by[it.layer]) { by[it.layer] = []; layers.push(it.layer); } by[it.layer].push(it.svg); });
      var body = layers.map(function (l) { return '<g id="' + esc(l) + '" inkscape:groupmode="layer" inkscape:label="' + esc(l) + '">' + by[l].join("") + "</g>"; }).join("\n");
      var bg = opts.background ? '<rect width="100%" height="100%" fill="' + esc(opts.background) + '"/>' : "";
      var meta = opts.title ? "<title>" + esc(opts.title) + "</title>" : "";
      return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="' + n(width) + 'mm" height="' + n(height) + 'mm" viewBox="0 0 ' + n(width) + " " + n(height) + '" stroke-linecap="round" stroke-linejoin="round">' + meta + bg + "\n" + body + "\n</svg>";
    }
  };
}
