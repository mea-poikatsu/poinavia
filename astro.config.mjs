import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeSponsored from './rehype-sponsored.mjs';

// F-22: lastmod は確かな日付があるページにのみ付ける。
// このサイトではトップページだけが src/data/site.ts の SITE.dateModified（ページ上に最終更新日として表示）を持つため、
// lastmod はトップページのみ。その他のページには付けない（ビルド日の一律設定はしない）。
// 試作 2026-11-28: lastmod の正を正本 services-data.json の verified 最大値に寄せる（直書きの二重管理を解消）。
// 正本が読めない環境では従来値にフォールバックする。突合先: src/lib/freshness.ts の siteLastModified（表示側も同じ最大値を使う）。
import { readFileSync } from 'node:fs';
let TOP_LASTMOD = '2026-11-23';
try {
  const data = JSON.parse(readFileSync(new URL('../work/services-data.json', import.meta.url), 'utf-8'));
  const dates = (data.services ?? []).map((s) => s.verified).filter(Boolean).sort();
  if (dates.length) TOP_LASTMOD = dates[dates.length - 1];
} catch { /* フォールバック値のまま */ }

export default defineConfig({
  site: 'https://mea-poikatsu.github.io',
  base: '/poinavia',
  trailingSlash: 'always',
  markdown: {
    // 本文中の外部ドメインリンクへ rel="sponsored nofollow" を自動付与（開示ページの記載と実態を一致させる。他Astro系サイトと同一仕組みに統一：1-2是正 2026-11-28）
    rehypePlugins: [rehypeSponsored],
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/search/') && !page.endsWith('/newsletter/thanks/'),
      serialize(item) {
        if (item.url.endsWith('/poinavia/')) item.lastmod = TOP_LASTMOD;
        return item;
      },
    }),
  ],
});

// deploy re-trigger 2026-11-29 (CI build failure investigation)
