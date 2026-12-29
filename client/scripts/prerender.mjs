// Runs after `vite build`: writes a complete HTML file for every public page,
// so search engines and link previews get real content without running JavaScript.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const client = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(client, "dist");
const HEAD = "<!--app-head-->";
const ROOT = '<div id="root"></div>';

const { render, routes } = await import(
  pathToFileURL(path.join(client, "node_modules/.prerender/entry-server.js")).href
);
const template = await readFile(path.join(dist, "index.html"), "utf8");
if (!template.includes(HEAD) || !template.includes(ROOT)) {
  throw new Error("index.html must contain the app-head comment and an empty #root");
}

// Unknown URLs still load the app, but are not offered to search engines.
await writeFile(
  path.join(dist, "spa.html"),
  template.replace(HEAD, '<title>DevByLand</title><meta name="robots" content="noindex" />')
);

for (const route of routes) {
  const html = render(route);
  // React puts title, meta and link tags first; they belong in <head>.
  const head = html.match(/^(?:<title>[^<]*<\/title>|<meta [^>]*>|<link [^>]*>)+/)?.[0] ?? "";
  const body = html.slice(head.length);
  if (!head.includes("<title>") || !head.includes('rel="canonical"') || !body.includes("<h1")) {
    throw new Error(`Incomplete page: ${route}`);
  }
  const file = path.join(dist, route, "index.html");
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(
    file,
    template
      .replace(HEAD, () => head)
      .replace(ROOT, () => `<div id="root">${body}</div>`)
  );
}
console.log(`Prerendered ${routes.length} pages`);
