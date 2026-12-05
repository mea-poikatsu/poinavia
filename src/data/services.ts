// このファイルは正本 ~/workspace/site-migration/work/services-data.json（services節＋sites.blog.entries節）から
// 生成したハブ用データ。正本を直したら再生成すること（事実項目をここで直接編集しない）。
// アイコン文字・色は雛形 hub-template-yahoo-style.html の見た目の指定。

export interface HubService {
  slug: string;
  name: string;
  code: string | null;
  friendCode: string | null;
  url: string | null;
  officialSite: string | null;
  benefit: string;
  deadline: string | null;
  verified: string;
  category: string;
  categoryLabel: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export const SERVICE_CATEGORIES = [
  {
    "slug": "point-sites",
    "label": "ポイントサイト"
  },
  {
    "slug": "sns-video",
    "label": "SNS・動画"
  },
  {
    "slug": "payment-bank",
    "label": "決済・銀行"
  },
  {
    "slug": "new-apps",
    "label": "新アプリ"
  },
  {
    "slug": "others",
    "label": "その他"
  }
];

export const SERVICES: HubService[] = [
  {
    "slug": "freecash",
    "name": "Freecash",
    "code": "3BQLXB",
    "friendCode": null,
    "url": "https://freecash.com/r/3BQLXB",
    "officialSite": null,
    "benefit": "毎日のルーレットで無条件ボーナス",
    "deadline": null,
    "verified": "2026-11-24",
    "category": "point-sites",
    "categoryLabel": "ポイントサイト",
    "title": "Freecashの紹介コード 3BQLXB｜毎日のルーレットで無条件ボーナス",
    "description": "毎日のルーレットで無条件ボーナス、ログインするだけでもらえる報酬、高額案件も沢山。海外発の人気ポイ活サービス。スマホで簡単、初めての方も気軽にチャレンジできます。",
    "icon": "F",
    "color": "#01b763"
  },
  {
    "slug": "warau",
    "name": "ワラウ",
    "code": "bEs7",
    "friendCode": null,
    "url": "https://www.warau.jp/friend/reg/bEs5",
    "officialSite": null,
    "benefit": "最大2,500pt",
    "deadline": "キャンペーンは2027-01-31まで（個別条件は登録から60日以内に達成）",
    "verified": "2026-11-29",
    "category": "point-sites",
    "categoryLabel": "ポイントサイト",
    "title": "ワラウの紹介コード bEs7｜最大2,500pt・1pt＝1円の老舗ポイントサイト",
    "description": "1pt＝1円で分かりやすい老舗ポイントサイト。300ptから交換でき、交換先はVポイント・dポイント・ギフトカード・現金など約40種類。紹介経由なら初回ボーナスが300pt→500ptにアップ。",
    "icon": "ワ",
    "color": "#e03131"
  },
  {
    "slug": "moppy",
    "name": "モッピー",
    "code": "7xaGA123",
    "friendCode": null,
    "url": "https://pc.moppy.jp/entry/invite.php?invite=7xaGA123",
    "officialSite": null,
    "benefit": "最大7,000P",
    "deadline": null,
    "verified": "2026-11-29",
    "category": "point-sites",
    "categoryLabel": "ポイントサイト",
    "title": "モッピーの紹介コード 7xaGA123｜最大7,000P・累計利用者1,400万人突破",
    "description": "累計利用者1,400万人突破、20年以上の運営実績、東証プライム上場企業のセレスが運営する人気ポイントサイト。登録＋広告利用5,000P以上で最大7,000P。",
    "icon": "モ",
    "color": "#12b886"
  },
  {
    "slug": "hapitas",
    "name": "ハピタス",
    "code": "INXAHV",
    "friendCode": null,
    "url": "https://hapitas.jp/appinvite?i=26164523",
    "officialSite": null,
    "benefit": "最大2,300P",
    "deadline": "キャンペーンは2026-11-30まで",
    "verified": "2026-11-23",
    "category": "point-sites",
    "categoryLabel": "ポイントサイト",
    "title": "ハピタスの紹介コード INXAHV｜最大2,300円分・11月限定キャンペーンあり",
    "description": "1P＝1円、登録・利用は無料。お買い物以外にもゲームやアプリでもポイントが貯まります。登録＋条件達成で最大2,300P。",
    "icon": "ハ",
    "color": "#f59f00"
  },
  {
    "slug": "tiktok",
    "name": "TikTok",
    "code": "284097117",
    "friendCode": null,
    "url": "https://www.tiktok.com/d/2/ZS9f73DUaTHEE-3fczb/",
    "officialSite": null,
    "benefit": "最大6,000円分",
    "deadline": null,
    "verified": "2026-11-24",
    "category": "sns-video",
    "categoryLabel": "SNS・動画",
    "title": "TikTokの招待コード 284097117｜新規登録で6,000円分の報酬獲得チャンス",
    "description": "世界中で人気のショート動画アプリ。新規登録＋条件達成で6,000円分の報酬獲得チャンスがあります。登録時はWi-FiをOFFにしてモバイル通信で招待URLを直接開くのがコツ。",
    "icon": "T",
    "color": "#111111"
  },
  {
    "slug": "tiktok-lite",
    "name": "TikTok Lite",
    "code": "890270647",
    "friendCode": null,
    "url": "https://lite.tiktok.com/t/ZS9f73unLbRXS-wsJMe/",
    "officialSite": null,
    "benefit": "1,400円分",
    "deadline": null,
    "verified": "2026-11-24",
    "category": "sns-video",
    "categoryLabel": "SNS・動画",
    "title": "TikTok Liteの招待コード 890270647｜新規登録で1,400円分の報酬獲得チャンス",
    "description": "TikTokの軽量版。動画視聴などでコツコツポイントが貯まるポイ活向きアプリです。本家TikTokと両方登録するのもOK。",
    "icon": "L",
    "color": "#495057"
  },
  {
    "slug": "rakuten-mobile",
    "name": "楽天モバイル",
    "code": null,
    "friendCode": null,
    "url": "https://r10.to/hgZk3d",
    "officialSite": null,
    "benefit": "最大13,000pt",
    "deadline": null,
    "verified": "2026-11-28",
    "category": "payment-bank",
    "categoryLabel": "決済・銀行",
    "title": "楽天モバイルの紹介キャンペーン｜MNPなら13,000ポイント・新規なら12,000ポイント",
    "description": "初めてお申し込みされる方限定の紹介キャンペーン。料金が安くて電波も良い！と評判のプランです。他社から乗り換え（MNP）なら13,000ポイント、乗り換え以外なら12,000ポイント。",
    "icon": "楽",
    "color": "#bf0000"
  },
  {
    "slug": "paypay",
    "name": "PayPay",
    "code": "02-49XLFP8",
    "friendCode": null,
    "url": "https://s.paypay.ne.jp/5HWsZW",
    "officialSite": null,
    "benefit": "300pt",
    "deadline": null,
    "verified": "2026-11-28",
    "category": "payment-bank",
    "categoryLabel": "決済・銀行",
    "title": "PayPayの紹介コード 02-49XLFP8｜紹介者・被紹介者それぞれ300pt",
    "description": "国内最大級のスマホ決済。コード入力と1,000円以上の決済で、紹介者・被紹介者それぞれ300pt。どちらも新規登録から60日以内が条件です。",
    "icon": "P",
    "color": "#e8112d"
  },
  {
    "slug": "olive",
    "name": "SMBC Olive（三井住友銀行）",
    "code": "FF89103-3439377",
    "friendCode": null,
    "url": "https://www.smbc.co.jp/kojin/redirect/referral04/index.html",
    "officialSite": null,
    "benefit": "Vポイント1,000pt",
    "deadline": null,
    "verified": "2026-11-29",
    "category": "payment-bank",
    "categoryLabel": "決済・銀行",
    "title": "SMBC Oliveの紹介コード FF89103-3439377｜Vポイント1,000pt",
    "description": "Oliveアカウント紹介プログラム。エントリー＋Oliveアカウント契約＋契約日の翌月末時点で残高10,000円以上でVポイント1,000ptがもらえます。",
    "icon": "O",
    "color": "#6a994e"
  },
  {
    "slug": "airwallet",
    "name": "エアウォレット",
    "code": "6nzih9k",
    "friendCode": null,
    "url": "https://coinplus.go.link/jH372",
    "officialSite": null,
    "benefit": "COIN+残高300円分",
    "deadline": "新ラウンドは2026-12-21まで",
    "verified": "2026-11-24",
    "category": "payment-bank",
    "categoryLabel": "決済・銀行",
    "title": "エアウォレットの紹介コード 6nzih9k｜新規登録で300円分",
    "description": "銀行口座間の送金が手数料無料でできる便利なアプリ。登録は無料、スマホひとつで簡単に利用できます。紹介リンクから登録するとCOIN+残高300円分がもらえます。",
    "icon": "エ",
    "color": "#1c6fe8"
  },
  {
    "slug": "mercari",
    "name": "メルカリ",
    "code": "HKRDNM",
    "friendCode": null,
    "url": "https://link.jp.mercari.com/70tO/lpthbfqe",
    "officialSite": null,
    "benefit": "500円分",
    "deadline": null,
    "verified": "2026-11-28",
    "category": "payment-bank",
    "categoryLabel": "決済・銀行",
    "title": "メルカリの招待コード HKRDNM｜500円分お得にお買い物できる招待特典",
    "description": "国内最大級のフリマアプリ。アプリをインストールして登録時に招待コードを入力するだけで500円分お得にお買い物できます。",
    "icon": "メ",
    "color": "#e64980"
  },
  {
    "slug": "orikuji",
    "name": "オリくじ",
    "code": "AZ3pOY",
    "friendCode": null,
    "url": "https://bit.ly/4fEUA8S",
    "officialSite": null,
    "benefit": "500pt",
    "deadline": null,
    "verified": "2026-11-24",
    "category": "others",
    "categoryLabel": "その他",
    "title": "オリくじの招待コード AZ3pOY｜入力で500pt",
    "description": "0円でも楽しめるオンラインオリパ。招待コード入力で500ptプレゼント。さらに友達がショップで何かを購入すると、追加で引けるチャンスもあります。",
    "icon": "オ",
    "color": "#f76707"
  },
  {
    "slug": "pokekatsu",
    "name": "ポケカツ",
    "code": "2BGZ325P",
    "friendCode": null,
    "url": null,
    "officialSite": null,
    "benefit": "初回チャージ90%OFF",
    "deadline": null,
    "verified": "2026-11-23",
    "category": "others",
    "categoryLabel": "その他",
    "title": "ポケカツの招待コード 2BGZ325P｜初回チャージ90%OFFのオンラインオリパ",
    "description": "新規オープンしたオンラインオリパ。目玉はスロットガチャ。登録は無料、初回チャージは90%OFF。7日間ガチャも実施中です。",
    "icon": "ポ",
    "color": "#7048e8"
  },
  {
    "slug": "muse",
    "name": "Muse",
    "code": "WYKA9Y",
    "friendCode": null,
    "url": "https://muse.ai/join",
    "officialSite": null,
    "benefit": "10億Museトークン",
    "deadline": null,
    "verified": "2026-11-24",
    "category": "others",
    "categoryLabel": "その他",
    "title": "Museの招待コード WYKA9Y｜招待コードで10億Museトークンをゲット",
    "description": "AIアシスタント「Muse」の招待コードです。招待コードで10億Museトークンをゲットできます。参加後48時間以内に設定で入力してください。",
    "icon": "M",
    "color": "#343a40"
  },
  {
    "slug": "sampo",
    "name": "サンポ",
    "code": "GTKZ6E",
    "friendCode": null,
    "url": "https://www.sampo.cash/r/GTKZ6E",
    "officialSite": "https://www.sampo.cash/ja",
    "benefit": "4,000pt",
    "deadline": null,
    "verified": "2026-11-24",
    "category": "new-apps",
    "categoryLabel": "新アプリ",
    "title": "サンポの招待コード GTKZ6E｜歩くだけで4,000pt・1,000歩ごとに宝箱",
    "description": "歩くだけでポイントが貯まる無料アプリ。毎日の通勤・通学・お散歩がそのままポイ活になります。1,000歩ごとに宝箱が届くので、歩くのが楽しみになります。",
    "icon": "サ",
    "color": "#2f9e44"
  },
  {
    "slug": "butamaru",
    "name": "ぶたまる",
    "code": "JUTN9FH",
    "friendCode": null,
    "url": "https://app.moneypig.gy/friend_code?friend_code=JUTN9FH",
    "officialSite": null,
    "benefit": "500pt",
    "deadline": null,
    "verified": "2026-11-24",
    "category": "new-apps",
    "categoryLabel": "新アプリ",
    "title": "ぶたまるの招待コード JUTN9FH｜500pt・歩かなくてもできるポイ活",
    "description": "ぶたの風船をタップして短いCMを見るだけでポイントが貯まるアプリ。歩かなくてもOKなので、スキマ時間に気軽にポイ活できます。",
    "icon": "ぶ",
    "color": "#f06595"
  },
  {
    "slug": "mirapoi",
    "name": "ミラポイ",
    "code": "P3CQCWG3",
    "friendCode": null,
    "url": "https://mirapoi.go.link?adj_t=2582zjy0&adj_deep_link=mirapoi%3A%2F%2Fref%3Fcode%3DP3CQCWG3&adj_fallback=https%3A%2F%2Fmirapoi.jp%2F%3Fref%3DP3CQCWG3&adj_redirect_macos=https%3A%2F%2Fmirapoi.jp%2F%3Fref%3DP3CQCWG3",
    "officialSite": null,
    "benefit": "招待コード入力で400ptゲット",
    "deadline": null,
    "verified": "2026-11-28",
    "category": "new-apps",
    "categoryLabel": "新アプリ",
    "title": "ミラポイの招待コード P3CQCWG3｜未来を予想してポイ活・300コインから交換",
    "description": "野球の勝敗や天気など、未来を予想するポイ活アプリ。予想が的中するとコインが貯まる、新感覚のポイ活が楽しめます。",
    "icon": "ミ",
    "color": "#4dabf7"
  },
  {
    "slug": "tokueru",
    "name": "トクエル",
    "code": "9459GJ",
    "friendCode": null,
    "url": "https://tokueru.jp/invitations/9459GJ",
    "officialSite": null,
    "benefit": "5,000ポイント",
    "deadline": null,
    "verified": "2026-11-29",
    "category": "new-apps",
    "categoryLabel": "新アプリ",
    "title": "トクエルの招待コード 9459GJ｜新規登録で5,000ポイント・歩数＆タロット＆ミッション",
    "description": "歩くだけでポイントが貯まるポイ活アプリ。歩数のほか、タロットやミッションでもポイントが貯まるので、自分のペースで楽しめます。新規登録で5,000ポイントもらえます。",
    "icon": "ト",
    "color": "#0ca678"
  },
  {
    "slug": "dips",
    "name": "dipsファーム",
    "code": "MEAPOI",
    "friendCode": "9RNR7N",
    "url": "https://dips.underduck.io/farm/invite",
    "officialSite": null,
    "benefit": "水1,000g＋高級肥料10個",
    "deadline": null,
    "verified": "2026-11-29",
    "category": "new-apps",
    "categoryLabel": "新アプリ",
    "title": "dipsファームの招待コード MEAPOI｜水1,000g＋高級肥料10個・育ててギフトカードに挑戦",
    "description": "好きな作物を選んで毎日水をあげて育てると本物のギフトカードに挑戦できる無料ゲーム。メア特別コード入力で水1,000g＋高級肥料10個。登録から24時間以内にコードを入力してください。",
    "icon": "d",
    "color": "#66a80f"
  }
];
