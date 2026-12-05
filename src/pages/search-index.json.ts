import { SERVICES } from '../data/services';

// 検索インデックスは正本 services-data.json 由来のサービス（src/data/services.ts）から生成する。
export async function GET() {
  const index = SERVICES.map((s) => ({
    slug: s.slug,
    service: s.name,
    category: s.categoryLabel,
    benefit: s.benefit,
    code: s.code ?? '',
    title: s.title,
    description: s.description,
    // ハブに個別記事ページはないため、検索結果のリンクはトップページ内のサービス行へ
    url: `/poinavia/#svc-${s.slug}`,
    // サンポ・ポケカツは紹介URLがなく、サンポは公式サイトを案内先にする。
    registerUrl: s.url ?? s.officialSite ?? ''
  }));
  return new Response(JSON.stringify(index), {
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}
