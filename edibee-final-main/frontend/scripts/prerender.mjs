// After `vite build`, bakes each page's HTML into its own file (served without .html via cleanUrls).
// dist/feedback.html keeps the empty template, so /feedback never flashes another page.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const template = readFileSync(resolve(root, "dist/index.html"), "utf8");
const EMPTY = '<div id="root"></div>';
if (!template.includes(EMPTY)) throw new Error("prerender: no empty #root div in dist/index.html");
const { render } = await import(pathToFileURL(resolve(root, "dist-server/entry-server.js")).href);

const pages = [
  { path: "/", file: "index.html" },
  {
    path: "/sevaco", file: "sevaco.html",
    title: "Sevaco: 4,806 app installs at ₹3.75 each | Edibee Media",
    description: "How Edibee ran the whole campaign for a Goa task app, from the founder's story to install ads that cost ₹3.75 each.",
  },
  {
    path: "/dna-run", file: "dna-run.html",
    title: "DNA Run for Glory: 700+ sign-ups on ₹4,364 of ads | Edibee Media",
    description: "How Edibee filled a run in Margao with reels, daily posts and creators: 13.6 lakh views in 30 days, at least 88% without ads.",
  },
];

writeFileSync(resolve(root, "dist/feedback.html"), template);
for (const p of pages) {
  const html = render(p.path);
  if (!html || html.length < 1000) throw new Error(`prerender: ${p.path} looks empty, refusing to ship it`);
  let out = template;
  const swap = (re, to) => {
    if (!re.test(out)) throw new Error(`prerender: ${re} not found for ${p.path}`);
    out = out.replace(re, (_, a, b) => a + to + b);
  };
  if (p.title) {
    const t = p.title, d = p.description;
    swap(/(<title>)[^<]*(<\/title>)/, t);
    for (const k of ['property="og:title"', 'name="twitter:title"']) swap(new RegExp(`(<meta ${k}\\s+content=")[^"]*(")`), t);
    for (const k of ['name="description"', 'property="og:description"', 'name="twitter:description"']) swap(new RegExp(`(<meta\\s+${k}\\s+content=")[^"]*(")`), d);
    swap(/(<link rel="canonical" href=")[^"]*(")/, `https://edibee.in${p.path}`);
    swap(/(<meta property="og:url" content=")[^"]*(")/, `https://edibee.in${p.path}`);
  }
  writeFileSync(resolve(root, "dist", p.file), out.replace(EMPTY, () => `<div id="root">${html}</div>`));
  console.log(`prerender: ${p.path} (${(html.length / 1024).toFixed(0)} KB)`);
}
rmSync(resolve(root, "dist-server"), { recursive: true, force: true });
