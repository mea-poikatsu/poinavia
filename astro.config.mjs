import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeSponsored from './rehype-sponsored.mjs';
import { readFileSync } from 'node:fs';

// sitemap lastmod 自動生成（2026-12-07 全体改善12）：
// tools/update-lastmod.mjs が dist 本文ハッシュと tools/lastmod-manifest.json を比べ、
// 本文が変わったページだけ lastmod を当日へ進める。ここでは manifest の値を付けるだけ。
// ビルド日の一律設定はしない。manifest の変更はコミットに含めること。
let LASTMOD = {};
try { LASTMOD = JSON.parse(readFileSync(new URL('./tools/lastmod-manifest.json', import.meta.url), 'utf-8')); } catch {}

export default defineConfig({
  site: 'https://mea-poikatsu.github.io',
  base: '/poinavia',
  trailingSlash: 'always',
  markdown: {
    rehypePlugins: [rehypeSponsored],
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/search/') && !page.endsWith('/newsletter/thanks/'),
      serialize(item) {
        const entry = LASTMOD[new URL(item.url).pathname];
        if (entry?.lastmod) item.lastmod = entry.lastmod;
        return item;
      },
    }),
  ],
});
