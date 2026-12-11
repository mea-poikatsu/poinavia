// サイト共通の設定。GA4測定IDはユーザーから提供され次第ここに入れる。
// 空のままならGA4スクリプトは出力されない。
export const SITE = {
  name: 'POINAVIA（ポイナビア）',
  operator: 'POINAVIA運営事務局',
  siteUrl: 'https://mea-poikatsu.github.io/poinavia',
  description:
    'POINAVIA（ポイナビア）はポイ活の総合ポータル。Freecash・ワラウ・モッピー・ハピタス・ポイントタウン・げん玉・ECナビ・TikTok・TikTok Lite・ぶたまる・dipsファーム・オリくじ・ポケカツ・サンポ・楽天モバイル・PayPay・エアウォレット・メルカリ・うさポ・トリマ・ンポポの全21サービスの紹介コード・特典・条件・締切をまとめています。',
  dateModified: '2026-12-11',
  gaMeasurementId: 'G-8BB8V3DRW8',
  xAccount: 'https://x.com/Boukansaizin000',
  noteUrl: 'https://note.com/k_n702',
  boardUrl: 'https://mea-poikatsu.github.io/poilinka/?utm_source=poinavia&utm_medium=internal&utm_campaign=cross-site&utm_content=footer',
  blogUrl: 'https://mea-poikatsu.github.io/poinavia/',
} as const;

// Astro 5ではcontent collectionのentry.idに拡張子（.md）が付くため、URL用スラッグに変換する
export const slugOf = (id: string) => id.replace(/\.md$/, '');

// ハブのカード表示順＝おすすめ順位（2026-11-23 全運営一新バッチ2で統一、
// 2026-12-05 No.37 で現行のおすすめ順位＝MEMORY §4 へ付け替え）
// ①Freecash ②ワラウ ③TikTok系統（本家→Lite） ④モッピー ⑤ハピタス
// ⑥ぶたまる ⑦dipsファーム ⑧その他
export const HUB_ORDER = [
  'freecash',
  'warau',
  'tiktok',
  'tiktok-lite',
  'moppy',
  'hapitas',
  'butamaru',
  'dips',
  'sampo',
  'mirapoi',
  'tokueru',
] as const;

export const CATEGORIES = [
  { slug: 'point-sites', name: 'ポイントサイト' },
  { slug: 'sns-video', name: 'SNS・動画' },
  { slug: 'payment-bank', name: '決済・銀行・通信' },
  { slug: 'others', name: 'その他' },
  { slug: 'new-apps', name: '新着ポイ活アプリ' },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export const CATEGORY_NAMES: Record<string, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c.name]),
);

// 姉妹ブログ（旧muse.ai URL。2026-11-21にGitHub Pagesの新URLへ更新済み）
export const MEDIA_HOME = [
  {
    name: 'POISHIRABE（ポイシラベ）',
    note: '気になるサービスを探して比べてみてね♪',
    url: 'https://mea-poikatsu.github.io/poishirabe/',
  },
  {
    name: 'POIKURABE（ポイクラベ）',
    note: 'おすすめ順に並べた紹介コード案内。',
    url: 'https://mea-poikatsu.github.io/poikurabe/',
  },
  {
    name: 'CODEMIKKE（コードミッケ）',
    note: '検索と絞り込みに特化。サービス名やカテゴリから紹介コードを素早く探せます。',
    url: 'https://mea-poikatsu.github.io/codemikke/',
  },
] as const;

export const MEDIA_BLOGS = [
  {
    name: 'POISIGNAL（ポイシグナル）',
    note: '読み物スタイルでじっくり紹介。特集記事のように読んでから登録したい方に。',
    url: 'https://mea-poikatsu.github.io/poisignal/',
  },
  {
    name: 'POILEARNIA（ポイラニア）',
    note: 'ポイ活が初めての方にも分かりやすく、やさしく案内する初心者向けブログです。',
    url: 'https://mea-poikatsu.github.io/poilearnia/',
  },
  {
    name: 'POIGAMEQUEST（ポイゲームクエスト）',
    note: 'ゲームを遊んで稼ぐ案件が中心。Freecashなどゲーム系ポイ活を深掘りしています。',
    url: 'https://mea-poikatsu.github.io/poigamequest/?utm_source=poinavia&utm_medium=internal&utm_campaign=cross-site&utm_content=top',
  },
  {
    name: 'POIRECORD（ポイレコード）',
    note: '全サービスの紹介コードを一覧でまとめたブログ。まとめて確認したい方に。',
    url: 'https://mea-poikatsu.github.io/poirecord/',
  },
] as const;

// 現在地マップ用：SNS（X・Instagram・TikTok・note）
export const SNS_LINKS = [
  {
    name: 'X（@Boukansaizin000）',
    note: '毎日のポイ活記録とお得情報を投稿中。フォロー歓迎♪',
    url: 'https://x.com/Boukansaizin000',
  },
  {
    name: 'Instagram（@mea.poikatsu）',
    note: '画像で分かる紹介コードと特典まとめを発信中。',
    url: 'https://www.instagram.com/mea.poikatsu/',
  },
  {
    name: 'TikTok（@mea_poikatsu）',
    note: '動画でポイ活の始め方とお得情報を発信中。',
    url: 'https://www.tiktok.com/@mea_poikatsu',
  },
  {
    name: 'note',
    note: '実践レポートと深掘り解説。詳しい始め方を書いています。',
    url: 'https://note.com/k_n702',
  },
] as const;

// 現在地マップ用：外部ブログ
export const EXTERNAL_BLOGS = [
  {
    name: 'はてなブログ',
    note: '検索から見つけやすい解説記事の受け皿。',
    url: 'https://mea-poikatsu.hatenablog.com/',
  },
  {
    name: 'Seesaaブログ',
    note: 'メアのポイ活実践記録ブログ。',
    url: 'https://mea-poikatsu.seesaa.blog/',
  },
  {
    name: 'Blogger',
    note: 'お得情報への入口ブログ。',
    url: 'https://mea-poikatsu.blogspot.com',
  },
  // FC2ブログ（meapoikatsu.blog.fc2.com）は2026-11-28の見直しで404（リンク切れ）を確認したため、
  // 代替の正本がないのでリンクを除去した（hub-review-2026-11-28 CHECK-LINKS 参照）。
] as const;
