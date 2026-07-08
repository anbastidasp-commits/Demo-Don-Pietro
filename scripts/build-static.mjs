// ------------------------------------------------------------------
//  build-static.mjs — genera una vista previa estática para abrir el
//  sitio en Chrome SIN servidor (file://).
//
//  Qué hace:
//   1. Corre `next build` con STATIC_EXPORT=true  ->  carpeta out/
//   2. Arregla rutas absolutas que rompen bajo file://:
//        - url(/_next/static/media/...) en el CSS  ->  ../media/... (fuentes)
//        - cualquier "/_next/ restante en el HTML  ->  "./_next/
//        - "/favicon.ico" y "/images/ en el HTML   ->  relativos
//
//  Uso:  npm run static   (o doble clic en Actualizar-vista.bat)
// ------------------------------------------------------------------
import { execSync } from "node:child_process";
import {
  readdirSync,
  readFileSync,
  writeFileSync,
  existsSync,
  statSync,
  cpSync,
} from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url))); // .../scripts/.. = raíz
const outDir = join(root, "out");

console.log("→ Generando export estático (STATIC_EXPORT=true next build)…\n");
execSync("npx next build", {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, STATIC_EXPORT: "true" },
});

if (!existsSync(join(outDir, "index.html"))) {
  console.error("\n✗ No se generó out/index.html. Revisa el build de arriba.");
  process.exit(1);
}

// Asegura que todo public/ esté en out/ (Next a veces no copia subcarpetas
// como videos/). force:false => no pisa lo ya generado por Next.
const publicDir = join(root, "public");
if (existsSync(publicDir)) {
  cpSync(publicDir, outDir, { recursive: true, force: false, errorOnExist: false });
}

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

let cssFixed = 0;
let htmlFixed = 0;

for (const file of walk(outDir)) {
  if (file.endsWith(".css")) {
    const before = readFileSync(file, "utf8");
    // Fuentes self-hosteadas. El CSS vive en out/_next/static/css/, las
    // fuentes en out/_next/static/media/  ->  ruta relativa correcta: ../media/
    const after = before.replace(
      /url\((['"]?)(?:\.{0,2}\/)*_next\/static\/media\//g,
      "url($1../media/",
    );
    if (after !== before) {
      writeFileSync(file, after);
      cssFixed++;
    }
  } else if (file.endsWith(".html")) {
    const before = readFileSync(file, "utf8");
    let after = before
      .replaceAll('"/_next/', '"./_next/')
      .replaceAll("'/_next/", "'./_next/")
      .replaceAll('"/images/', '"./images/')
      // favicon: la metadata de Next emite "/favicon.ico?favicon.<hash>.ico"
      // (absoluto). Tomamos el prefijo, conservando el query si lo trae.
      .replaceAll('"/favicon.ico', '"./favicon.ico')
      .replaceAll('"https://donpietro.pe/favicon.ico', '"./favicon.ico');
    if (after !== before) {
      writeFileSync(file, after);
      htmlFixed++;
    }
  }
}

console.log(`\n✓ Vista previa lista en: ${join(outDir, "index.html")}`);
console.log(`  · CSS de fuentes ajustados: ${cssFixed}`);
console.log(`  · HTML ajustados (seguridad): ${htmlFixed}`);
console.log("  · Ábrelo con doble clic (se abre en Chrome, sin servidor).\n");
