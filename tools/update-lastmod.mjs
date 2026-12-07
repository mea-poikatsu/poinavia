// sitemap lastmod 自動生成（2026-12-07 全体改善12）
// dist の各ページ本文（<main>内、script/style/コメント除く）のハッシュを
// tools/lastmod-manifest.json と比べ、本文が変わったページだけ lastmod を
// 当日（JST）へ進める。変わっていないページは前回値を保持する。
// 初回（manifestに無いページ）は当日を入れる。manifest の変更はコミットに含めること。
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';

const base = process.argv[2] || '';
const dist = new URL('../dist/', import.meta.url).pathname;
const manifestPath = new URL('./lastmod-manifest.json', import.meta.url).pathname;
let manifest = {};
try { manifest = JSON.parse(readFileSync(manifestPath, 'utf-8')); } catch {}
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo' }).format(new Date());
const EXCLUDE = [/^\/404\.html$/, /\/search\/$/, /\/newsletter\/thanks\/$/, /^\/google[0-9a-f]+\.html$/];

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (name.endsWith('.html')) yield p;
  }
}
function bodyHash(html) {
  const m = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  let body = m ? m[1] : html;
  body = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
             .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
             .replace(/<!--[\s\S]*?-->/g, '')
             .replace(/\s+/g, ' ').trim();
  return createHash('sha256').update(body).digest('hex');
}
let changed = 0;
for (const file of walk(dist)) {
  const rel = relative(dist, file).split('\\').join('/');
  let path = '/' + rel.replace(/index\.html$/, '');
  if (EXCLUDE.some((r) => r.test(path))) continue;
  const key = base + path;
  const hash = bodyHash(readFileSync(file, 'utf-8'));
  const prev = manifest[key];
  if (!prev || !prev.lastmod || prev.hash !== hash) {
    manifest[key] = { hash, lastmod: today };
    changed++;
  }
}
const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(manifestPath, JSON.stringify(sorted, null, 2) + '\n');
console.log(`lastmod manifest: ${Object.keys(sorted).length} pages, ${changed} advanced to ${today}`);
