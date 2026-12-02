// The press's engine: turns config + parameter values + a seed into SVG.
// Shared by the web press (press.js) and the batch renderer (render.mjs).
import { createPen, rng, noise2D } from "./pen.js";
import { draw } from "../src/system.js?v=20261202c";

export function defaults(config) {
  var v = {};
  (config.params || []).forEach(function (p) { v[p.key] = p.value; });
  return v;
}

export function page(config) {
  var pp = config.paper || {};
  return { width: pp.width || 420, height: pp.height || 594, margin: pp.margin == null ? 15 : pp.margin };
}

// Resolve the same message for previews, downloads, sheets and batch rendering.
export function resolveMessage(values, seed) {
  var v = Object.assign({}, values);
  if (v.message_mode !== "Generate a message") return v;
  var text = String(seed), number = /^\d+$/.test(text) ? Number(text) : null;
  if (number === null || !Number.isSafeInteger(number) || number < 1) {
    number = 0;
    for (var i = 0; i < text.length; i++) number = (Math.imul(number, 31) + text.charCodeAt(i)) >>> 0;
    number += 1;
  }
  // Seeds 1–20 include 18 distinct meeting instructions and both route-only
  // no-meeting instructions. Later seed groups repeat the message cycle.
  var n = (number - 1) % 20;
  v.meeting = n < 18 ? "Meet" : "Do not meet";
  v.route = n >= 18 ? (n === 18 ? "Safe" : "Unsafe - take another route") : (Math.floor(n / 8) % 2 ? "Unsafe - take another route" : "Safe");
  v.time = ["Morning", "Midday", "Evening", "Night"][n % 4];
  v.partners = ["Neither", "Left person", "Right person", "Both"][Math.floor(n / 4) % 4];
  v.place = Math.floor(n / 16) % 2 ? "Second location" : "First location";
  return v;
}

export function render(config, values, seed) {
  var pg = page(config), pen = createPen(pg.width, pg.height);
  var r = rng(seed), nz = noise2D(seed);
  var chance = Object.assign({}, r, { noise: nz, seed: seed });
  draw(pen, resolveMessage(values, seed), chance, pg);
  var title = (config.identity ? config.identity + " · " : "") + (config.title || "") + " · seed " + seed;
  return {
    svg: pen.toSVG({ background: config.background, title: title }),
    plotSVG: pen.toSVG({ title: title }), // no background: what the plotter draws
    count: pen.count(),
    page: pg
  };
}

// 007_seed-41822_rows-48_scale-1.6
export function fileName(config, values, seed, index) {
  var keys = (config.params || []).filter(function (p) { return p.type === "range" || p.type === "number"; }).slice(0, 2);
  var parts = [String(index == null ? 1 : index).padStart(3, "0"), "seed-" + seed];
  keys.forEach(function (p) { parts.push(p.key + "-" + values[p.key]); });
  return parts.join("_").replace(/[^a-zA-Z0-9_.-]/g, "");
}

