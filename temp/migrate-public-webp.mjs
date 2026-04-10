#!/usr/bin/env node
/**
 * One-off (completed TW-2026-04-10-105): delete unused public images, convert used PNGs to WebP.
 *
 * If `logo-header-chip.png` is corrupt, generate `logo-header-chip.webp` from `logo-header.png`
 * (resize 130×118 fit inside) before converting remaining PNGs.
 *
 * Run from repo root: node temp/migrate-public-webp.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const publicDir = path.join(root, "public");

function walk(dir) {
  let out = [];
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === "node_modules" || ent.name === ".git") continue;
      out = out.concat(walk(p));
    } else if (/\.(tsx?|jsx?|css)$/.test(ent.name)) {
      out.push(p);
    }
  }
  return out;
}

function buildCorpus() {
  let corpus = "";
  for (const d of ["app", "components", "lib"]) {
    walk(path.join(root, d)).forEach((f) => {
      corpus += "\n" + fs.readFileSync(f, "utf8");
    });
  }
  corpus += "\n" + fs.readFileSync(path.join(root, "app", "globals.css"), "utf8");
  return corpus;
}

function usedByCorpus(webPath, corpus) {
  const patterns = new Set();
  patterns.add(webPath);
  const parts = webPath.split("/").filter(Boolean);
  patterns.add("/" + parts.map(encodeURIComponent).join("/"));
  for (const p of patterns) {
    if (corpus.includes(p)) return true;
  }
  return false;
}

const exts = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".ico", ".avif"]);

function listPublicImages() {
  const out = [];
  function w(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) w(p);
      else if (exts.has(path.extname(ent.name).toLowerCase())) out.push(p);
    }
  }
  w(publicDir);
  return out;
}

const corpus = buildCorpus();
const allAbs = listPublicImages();
const used = [];
const unused = [];

for (const abs of allAbs) {
  const relFromPublic = abs.slice(publicDir.length).replace(/\\/g, "/");
  const webPath = relFromPublic.startsWith("/") ? relFromPublic : "/" + relFromPublic;
  if (usedByCorpus(webPath, corpus)) used.push({ abs, webPath });
  else unused.push(abs);
}

console.log(`Unused: ${unused.length}, Used: ${used.length}`);

for (const abs of unused) {
  fs.unlinkSync(abs);
  console.log("deleted:", path.relative(root, abs));
}

const pngUsed = used.filter((u) => u.webPath.toLowerCase().endsWith(".png"));

for (const { abs, webPath } of pngUsed) {
  const dir = path.dirname(abs);
  const base = path.basename(abs, ".png");
  const outAbs = path.join(dir, `${base}.webp`);
  await sharp(abs).webp({ quality: 88 }).toFile(outAbs);
  fs.unlinkSync(abs);
  console.log("webp:", webPath, "->", webPath.replace(/\.png$/i, ".webp"));
}

console.log("Done PNG→WebP:", pngUsed.length);

function replacePathsInSources() {
  const files = [
    ...walk(path.join(root, "app")),
    ...walk(path.join(root, "components")),
    ...walk(path.join(root, "lib")),
    path.join(root, "app", "globals.css"),
  ];
  for (const f of files) {
    if (!/\.(tsx?|css)$/.test(f)) continue;
    let s = fs.readFileSync(f, "utf8");
    const next = s.replace(/\/figma\/[^"']+\.png/g, (m) => m.replace(/\.png$/i, ".webp"));
    if (next !== s) {
      fs.writeFileSync(f, next);
      console.log("updated:", path.relative(root, f));
    }
  }
}

replacePathsInSources();
