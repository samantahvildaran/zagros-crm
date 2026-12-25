/**
 * Safe <button> -> <Button> migration (brace/quote-aware tag parser).
 * Run: node scripts/migrate-buttons.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("src");
const IMPORT_LINE = `import Button from "@/components/ui/Button";`;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith(".tsx") && entry.name !== "Button.tsx") out.push(full);
  }
  return out;
}

function findButtonOpenTags(source) {
  const tags = [];
  let i = 0;
  while (i < source.length) {
    const start = source.indexOf("<button", i);
    if (start === -1) break;
    const after = source[start + 7];
    if (after && /[A-Za-z0-9]/.test(after)) {
      i = start + 7;
      continue;
    }

    let j = start + 7;
    let depthBrace = 0;
    let depthParen = 0;
    let depthBracket = 0;
    let quote = null;
    let selfClosing = false;

    while (j < source.length) {
      const ch = source[j];
      if (quote) {
        if (ch === "\\" && quote !== "`") {
          j += 2;
          continue;
        }
        if (ch === quote) quote = null;
        j++;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === "`") {
        quote = ch;
        j++;
        continue;
      }
      if (ch === "{") {
        depthBrace++;
        j++;
        continue;
      }
      if (ch === "}") {
        depthBrace = Math.max(0, depthBrace - 1);
        j++;
        continue;
      }
      if (ch === "(") {
        depthParen++;
        j++;
        continue;
      }
      if (ch === ")") {
        depthParen = Math.max(0, depthParen - 1);
        j++;
        continue;
      }
      if (ch === "[") {
        depthBracket++;
        j++;
        continue;
      }
      if (ch === "]") {
        depthBracket = Math.max(0, depthBracket - 1);
        j++;
        continue;
      }

      if (depthBrace === 0 && depthParen === 0 && depthBracket === 0) {
        if (ch === "/" && source[j + 1] === ">") {
          selfClosing = true;
          j += 2;
          break;
        }
        if (ch === ">") {
          j++;
          break;
        }
      }
      j++;
    }

    const attrsEnd = selfClosing ? j - 2 : j - 1;
    tags.push({
      start,
      end: j,
      selfClosing,
      attrs: source.slice(start + 7, attrsEnd),
    });
    i = j;
  }
  return tags;
}

function inferVariant(className = "") {
  const c = className.toLowerCase();
  if (/bg-danger|bg-\[\#ef4444\]|bg-red-|text-danger|border-danger|hover:bg-danger|text-\[\#ef4444\]/.test(c))
    return "danger";
  if (/bg-warning|text-warning|bg-amber-|text-amber-/.test(c)) return "pending";
  if (/bg-success|text-success|bg-emerald-|bg-\[\#10b981\]/.test(c)) return "success";
  if (/bg-brand|text-brand|bg-gradient-brand|shadow-brand|bg-brand-700|bg-brand-800/.test(c))
    return "primary";
  if (/bg-transparent/.test(c) && !/border/.test(c)) return "ghost";
  if (
    /border-border|bg-bg-panel|bg-bg-header|bg-bg-page|text-text-secondary|text-text-muted|bg-bg-panel-alt|bg-bg-panel-hard/.test(
      c,
    )
  )
    return "secondary";
  return "primary";
}

function inferSize(className = "") {
  const c = className;
  const looksIcon =
    (/\bh-[89]\b/.test(c) || /\bw-[89]\b/.test(c) || /\bp-1(?:\.5)?\b/.test(c)) &&
    !/\bpx-[3-9]\b/.test(c) &&
    !/\bpx-1[0-9]\b/.test(c);
  if (looksIcon) return "icon";
  if (/\btext-xs\b/.test(c) || (/\bpx-3\b/.test(c) && /\bpy-1/.test(c))) return "sm";
  if (/\bpx-5\b|\bpx-6\b|\bpx-10\b|\bpy-3\b|\bh-11\b|\bh-12\b/.test(c)) return "lg";
  return "md";
}

function cleanClassName(className = "") {
  return className
    .split(/\s+/)
    .filter(Boolean)
    .filter((token) => {
      if (
        /^(bg-|text-|border-|shadow-|hover:|active:|disabled:|focus:|focus-visible:|ring-|outline-|group-hover:)/.test(
          token,
        )
      ) {
        if (/dashed/.test(className) && /^border/.test(token)) return true;
        return false;
      }
      if (/^rounded-/.test(token)) return false;
      if (/^font-(medium|semibold|bold)$/.test(token)) return false;
      if (/^transition/.test(token)) return false;
      if (/^duration-/.test(token)) return false;
      if (/^cursor-/.test(token)) return false;
      return true;
    })
    .join(" ");
}

function extractClassName(attrs) {
  let m = attrs.match(/className="([^"]*)"/);
  if (m) return { value: m[1], kind: "string", raw: m[0] };
  m = attrs.match(/className='([^']*)'/);
  if (m) return { value: m[1], kind: "string", raw: m[0] };
  m = attrs.match(/className=\{`([\s\S]*?)`\}/);
  if (m) return { value: m[1], kind: "template", raw: m[0] };
  m = attrs.match(/className=\{([\s\S]*)\}/);
  if (m) return { value: m[1], kind: "expr", raw: m[0] };
  return null;
}

function transformOpening(attrs, selfClosing) {
  let a = attrs || "";
  const cn = extractClassName(a);

  if (!cn) {
    if (!/\bvariant=/.test(a)) a += ` variant="primary"`;
    if (!/\bhideIcon\b/.test(a)) a += ` hideIcon`;
    a = a.replace(/\s+/g, " ").trim();
    return selfClosing ? `<Button ${a} />` : `<Button ${a}>`;
  }

  if (cn.kind === "expr" || (cn.kind === "template" && cn.value.includes("${"))) {
    if (!/\bvariant=/.test(a)) a += ` variant="secondary"`;
    if (!/\bhideIcon\b/.test(a)) a += ` hideIcon`;
    a = a.replace(/\s+/g, " ").trim();
    return selfClosing ? `<Button ${a} />` : `<Button ${a}>`;
  }

  const className = cn.value;
  const variant = inferVariant(className);
  const size = inferSize(className);
  const cleaned = cleanClassName(className);

  a = a.replace(cn.raw, "");
  if (!/\bvariant=/.test(a)) a += ` variant="${variant}"`;
  if (!/\bsize=/.test(a) && size !== "md") a += ` size="${size}"`;
  if (!/\bhideIcon\b/.test(a)) a += ` hideIcon`;
  if (cleaned) a += ` className="${cleaned}"`;

  a = a.replace(/\s+/g, " ").trim();
  return selfClosing ? `<Button ${a} />` : `<Button ${a}>`;
}

function ensureImport(source) {
  if (source.includes("@/components/ui/Button")) return source;
  if (/^["']use client["'];?\r?\n/.test(source)) {
    return source.replace(/^(["']use client["'];?\r?\n)/, `$1${IMPORT_LINE}\n`);
  }
  const m = source.match(/^import .+$/m);
  if (m) {
    const idx = source.indexOf(m[0]);
    return `${source.slice(0, idx)}${IMPORT_LINE}\n${source.slice(idx)}`;
  }
  return `${IMPORT_LINE}\n${source}`;
}

function transformFile(filePath) {
  let source = fs.readFileSync(filePath, "utf8");
  if (!/<button\b/.test(source)) return { filePath, changed: false, count: 0 };

  const tags = findButtonOpenTags(source);
  if (tags.length === 0) return { filePath, changed: false, count: 0 };

  // replace from end to start
  for (let t = tags.length - 1; t >= 0; t--) {
    const tag = tags[t];
    const replacement = transformOpening(tag.attrs, tag.selfClosing);
    source = source.slice(0, tag.start) + replacement + source.slice(tag.end);
  }

  source = source.replace(/<\/button>/g, "</Button>");
  source = ensureImport(source);
  fs.writeFileSync(filePath, source, "utf8");
  return { filePath, changed: true, count: tags.length };
}

const files = walk(ROOT);
const results = [];
for (const f of files) {
  if (f.includes(`${path.sep}ui-lab${path.sep}`)) continue;
  const r = transformFile(f);
  if (r.changed) results.push(r);
}

const total = results.reduce((s, r) => s + r.count, 0);
console.log(`Migrated ${results.length} files, ${total} buttons`);
for (const r of results.sort((a, b) => b.count - a.count)) {
  console.log(
    `  ${r.count.toString().padStart(3)}  ${path.relative(process.cwd(), r.filePath)}`,
  );
}
