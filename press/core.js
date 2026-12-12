// The press engine turns configuration, values and a seed into SVG.
import { createPen, rng } from "./pen.js";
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

export function render(config, values, seed) {
  var pg = page(config), pen = createPen(pg.width, pg.height);
  var r = rng(seed);
  var chance = Object.assign({}, r, { seed: seed });
  draw(pen, values, chance, pg);
  var title = (config.identity ? config.identity + " · " : "") + (config.title || "") + " · seed " + seed;
  return {
    svg: pen.toSVG({ background: config.background, title: title }),
    plotSVG: pen.toSVG({ title: title }),
    count: pen.count(),
    page: pg
  };
}

// Filenames include situation and a non-reversible short message fingerprint,
// so two messages for the same seed do not overwrite each other or expose text.
function fingerprint(text) {
  var h = 2166136261;
  String(text || "").normalize("NFC").toUpperCase().split("").forEach(function (c) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  });
  return (h >>> 0).toString(16).padStart(8, "0");
}

export function fileName(config, values, seed, index) {
  var parts = [String(index == null ? 1 : index).padStart(3, "0"), "seed-" + seed];
  if (values.situation) parts.push("situation-" + values.situation);
  if (values.message) parts.push("message-" + fingerprint(values.message));
  return parts.join("_").replace(/[^a-zA-Z0-9_.-]/g, "");
}
