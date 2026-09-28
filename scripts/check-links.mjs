import fs from "fs";
import path from "path";

const root = "c:/atlantadhamaka";
const files = [];

function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) {
      if (name !== "scripts" && name !== "node_modules") walk(full);
    } else if (name.endsWith(".html")) {
      files.push(full);
    }
  }
}

walk(root);
const bad = [];
for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  for (const href of hrefs) {
    if (href.startsWith("tel:") || href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:")) continue;
    const target = path.normalize(path.join(path.dirname(file), href.split("#")[0]));
    if (!fs.existsSync(target)) bad.push(`${path.relative(root, file)} -> ${href}`);
  }
}
console.log(`${files.length} pages`);
console.log(bad.length ? bad.join("\n") : "all links ok");
