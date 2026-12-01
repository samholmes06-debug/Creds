// Builds ONE self-contained demo file: demo/ProductA-Hub-demo.html
// It holds the hub, the mock sign-in and consent screens, the fonts, the sample PDFs and page pictures, and the PDF merge library,
// so it works on its own: no folders, no internet. It has no editor in it.
//   node src/make-demo.mjs
import fs from "node:fs";
import path from "node:path";
import url from "node:url";
import vm from "node:vm";

const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const read = p => fs.readFileSync(path.join(root, p), "utf8");
const b64 = p => fs.readFileSync(path.join(root, p)).toString("base64");
const uri = (p, mime) => `data:${mime};base64,${b64(p)}`;
const fill = (tpl, map) => Object.entries(map).reduce((s, [k, v]) => s.split(`{{${k}}}`).join(v), tpl);

const FONTS = [["gsk-light.woff", 300, "normal"], ["gsk-regular.woff", 400, "normal"], ["gsk-regularitalic.woff", 400, "italic"], ["gsk-bold.woff", 700, "normal"]];
const fontsCss = FONTS.map(([f, w, st]) => `@font-face { font-family: "GSK"; src: url(data:font/woff;base64,${b64("assets/fonts/" + f)}) format("woff"); font-weight: ${w}; font-style: ${st}; font-display: swap; }`).join("\n");

// Content: the sample content, with every file turned into data inside the page
const ctx = { window: {} }; vm.runInNewContext(read("content.js"), ctx);
const HUB = ctx.window.HUB;
const inline = p => (p && p.startsWith("assets/") ? uri(p, p.endsWith(".pdf") ? "application/pdf" : p.endsWith(".svg") ? "image/svg+xml" : p.endsWith(".png") ? "image/png" : "image/jpeg") : p);
for (const d of [HUB.core, ...HUB.modules]) { d.pdf = inline(d.pdf); d.images = (d.images || []).map(inline); }
HUB.brand.logo = inline(HUB.brand.logo);
HUB.prescribing.pdf = uri("assets/pdfs/PA-PI-sample.pdf", "application/pdf"); HUB.prescribing.pages = 2;

// The page script without the editor's hooks and the preview code
const script = read("src/hub.js")
  .replace(/\/\*PREVIEW_START\*\/[\s\S]*?\/\*PREVIEW_END\*\//, "")
  .replace(/\/\*EDIT_START\*\/[\s\S]*?\/\*EDIT_END\*\//, "");

const pdfLib = read("lib/pdf-lib.min.js");
if (pdfLib.includes("</script")) throw new Error("pdf-lib contains a closing script tag.");
const content = "<script>window.HUB = " + JSON.stringify(HUB).split("</").join("<\\/") + ";</script>";

const html = fill(read("src/template.html"), {
  TITLE: HUB.brand.pageTitle || "Product A Launch Story",
  FONTS_CSS: fontsCss,
  STYLE: read("src/style.css"),
  LIBS: "<script>" + pdfLib + "</script>",
  CONTENT: content,
  SCRIPT: script
});
fs.mkdirSync(path.join(root, "demo"), { recursive: true });
const out = path.join(root, "demo", "ProductA-Hub-demo.html");
fs.writeFileSync(out, html);
console.log("demo/ProductA-Hub-demo.html", (html.length / 1048576).toFixed(2) + " MB");
