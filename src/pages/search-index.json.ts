import { SERVICES } from '../data/services';

// 検索インデックスは正本 services-data.json 由来のサービス（src/data/services.ts）から生成する。
export async function GET() {
  const index = SERVICES.map((s) => ({
    slug: s.slug,
    service: s.name,
    category: s.categoryLabel,
    benefit: s.benefit,
    code: s.code ?? '',
    friendCode: s.friendCode ?? '',
    title: s.title,
    description: s.description,
    // 検索結果のリンクはサービス詳細ページへ（2026-12-07 新設）
    url: `/poinavia/service/${s.slug}/`,
    // サンポ・ポケカツは紹介URLがなく、サンポは公式サイトを案内先にする。
    registerUrl: s.url ?? s.officialSite ?? ''
  }));
  return new Response(JSON.stringify(index), {
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}
