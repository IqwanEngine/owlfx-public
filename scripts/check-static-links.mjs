#!/usr/bin/env node
/**
 * Link guard: pages served from /public (/my/*, /id/*, /interested,
 * /masterclass_registration, /qr/*, /maintenance) must be reached with a plain
 * <a href>, never react-router's <Link>/<NavLink>/navigate(), because the SPA
 * catch-all would redirect them to "/".
 *
 * Usage: node scripts/check-static-links.mjs
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("../src", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const STATIC =
  /(["'`]\/(?:my|id)\/|["'`]\/interested|["'`]\/masterclass_registration|["'`]\/qr\/|["'`]\/maintenance|STATIC_PAGES|registerMY|registerID|\bibMY\b|\bibID\b|qrOwlAlgo)/;

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|jsx?)$/.test(f) ? [p] : [];
  });
}

const problems = [];
let anchors = 0;

for (const file of walk(ROOT)) {
  const src = readFileSync(file, "utf8");
  const lines = src.split(/\r?\n/);

  // 1) <Link ...> / <NavLink ...> opening tags
  for (const m of src.matchAll(/<(?:Link|NavLink)\b[^>]*?(?:=>[^>]*?)*>/g)) {
    if (STATIC.test(m[0])) {
      const line = src.slice(0, m.index).split(/\r?\n/).length;
      problems.push(`${relative(ROOT, file)}:${line}  <Link> to a static page`);
    }
  }

  // 2) as={Link} (BentoCard etc.) followed by a `to=` within the next lines
  lines.forEach((ln, i) => {
    if (/as=\{(?:Link|NavLink)\}/.test(ln)) {
      const win = lines.slice(i, i + 6).join("\n");
      if (STATIC.test(win)) problems.push(`${relative(ROOT, file)}:${i + 1}  as={Link} to a static page`);
    }
    // 3) navigate("/my/...") / navigate(STATIC_PAGES...)
    if (/navigate\(/.test(ln) && STATIC.test(ln)) {
      problems.push(`${relative(ROOT, file)}:${i + 1}  navigate() to a static page`);
    }
    if (/<a\b/.test(ln) || /href=/.test(ln)) {
      if (STATIC.test(lines.slice(i, i + 3).join("\n"))) anchors++;
    }
  });
}

if (problems.length) {
  console.error("✖ Static pages linked through the router:\n  " + problems.join("\n  "));
  process.exit(1);
}
console.log(`✔ All static-page links use plain <a> (${anchors} anchor references checked).`);
