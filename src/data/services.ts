// このファイルは正本 ~/workspace/site-migration/work/services-data.json（surfaces.site=true の21件）から
// 生成したハブ用データ（2026-12-07 再生成：全排除のミラポイ・トクエルを除去し、
// ECナビ・ポイントタウン・げん玉を追加。コード・URL・特典・条件・期限・確認日は正本値）。
// 正本を直したら再生成すること（事実項目をここで直接編集しない）。
// title・description・icon・color・image は表示用。dipsは MEAPOI（code）と友達招待コード（friendCode）を併記する。

export interface HubService {
  slug: string;
  name: string;
  code: string | null;
  friendCode: string | null;
  url: string | null;
  officialSite: string | null;
  benefit: string;
  conditions: string[];
  deadline: string | null;
  verified: string;
  category: string;
  categoryLabel: string;
  title: string;
  description: string;
  image: string;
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
    "benefit": "1,430円分＋毎日のルーレットで無条件ボーナス",
    "conditions": [
      "スマホで簡単に始められます",
      "毎日のルーレットで無条件ボーナス",
      "ゲームにログインするだけでもらえる報酬",
      "高額案件が沢山"
    ],
    "deadline": null,
    "verified": "2026-11-24",
    "category": "point-sites",
    "categoryLabel": "ポイントサイト",
    "title": "Freecashの紹介コード 3BQLXB｜1,430円分＋毎日のルーレットで無条件ボーナス",
    "description": "毎日のルーレットで無条件ボーナス、ログインするだけでもらえる報酬、高額案件も沢山。海外発の人気ポイ活サービス。スマホで簡単、初めての方も気軽にチャレンジできます。",
    "image": "/assets/cards/s01-card-freecash.webp",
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
    "benefit": "2,500円分",
    "conditions": [
      "1pt＝1円、最低交換300pt（300円分）から",
      "紹介経由なら初回ボーナスが300円分→500円分にアップ",
      "2,500円分の内訳：はじめての方限定500円分＋はじめてのお買い物500円分＋アプリ広告500円分＋あんしん保証1,000円分",
      "ワラウコインは別物で10コイン＝1pt",
      "ポイントの有効期限は最終獲得から1年"
    ],
    "deadline": "キャンペーンは2027-01-31まで（個別条件は登録から60日以内に達成）",
    "verified": "2026-12-03",
    "category": "point-sites",
    "categoryLabel": "ポイントサイト",
    "title": "ワラウの紹介コード bEs7｜2,500円分・1pt＝1円の老舗ポイントサイト",
    "description": "1pt＝1円で分かりやすい老舗ポイントサイト。300ptから交換でき、交換先はVポイント・dポイント・ギフトカード・現金など約40種類。紹介経由なら初回ボーナスが300円分→500円分にアップ。",
    "image": "/assets/cards/s01-card-warau.webp",
    "icon": "ワ",
    "color": "#e03131"
  },
  {
    "slug": "hapitas",
    "name": "ハピタス",
    "code": "INXAHV",
    "friendCode": null,
    "url": "https://hapitas.jp/appinvite?i=26164523",
    "officialSite": null,
    "benefit": "2,400円分",
    "conditions": [
      "新規登録＋メール認証＋3日連続ログインで200円分",
      "期間中に掲載広告を利用し、有効判定期限までに合計5,000円分以上が「有効」で1,400円分",
      "新規登録者向けキャンペーンで500円分",
      "ハピタススマート設定で300円分（iOS限定）",
      "1P＝1円、交換は300ptから"
    ],
    "deadline": "12月紹介キャンペーンは2026-12-31まで（有効判定期限は2027-01-31まで）",
    "verified": "2026-12-03",
    "category": "point-sites",
    "categoryLabel": "ポイントサイト",
    "title": "ハピタスの紹介コード INXAHV｜条件達成で2,400円分",
    "description": "1P＝1円、登録・利用は無料。お買い物以外にもゲームやアプリでもポイントが貯まります。登録＋条件達成で2,400円分。",
    "image": "/assets/cards/s01-card-hapitas.webp",
    "icon": "ハ",
    "color": "#f59f00"
  },
  {
    "slug": "moppy",
    "name": "モッピー",
    "code": "7xaGA123",
    "friendCode": null,
    "url": "https://pc.moppy.jp/entry/invite.php?invite=7xaGA123",
    "officialSite": null,
    "benefit": "7,000円分（＋α 12月抽選ドリンクギフト）",
    "conditions": [
      "対象広告5,000円分以上の承認で紹介特典＋2,000円分",
      "達成期限は入会月の翌々月末まで",
      "＋α：12月紹介経由入会＋紹介者エントリーでセブン-イレブン選べるドリンクギフト抽選2,000名（2026-12-31まで登録、7,000円分とは分離）"
    ],
    "deadline": "12月友達紹介キャンペーンは2026-12-31まで（常時特典の達成期限は入会月の翌々月末まで）",
    "verified": "2026-12-03",
    "category": "point-sites",
    "categoryLabel": "ポイントサイト",
    "title": "モッピーの紹介コード 7xaGA123｜7,000円分・累計利用者1,400万人突破",
    "description": "累計利用者1,400万人突破、20年以上の運営実績、東証プライム上場企業のセレスが運営する人気ポイントサイト。登録＋広告利用5,000円分以上で7,000円分。",
    "image": "/assets/cards/s01-card-moppy.webp",
    "icon": "モ",
    "color": "#12b886"
  },
  {
    "slug": "tiktok",
    "name": "TikTok",
    "code": "284097117",
    "friendCode": null,
    "url": "https://www.tiktok.com/d/2/ZS95eXT2BVYrj-ifnut/",
    "officialSite": null,
    "benefit": "6,000円分",
    "conditions": [
      "新規登録＋条件達成で6,000円分の報酬獲得チャンス",
      "登録時はWi-FiをOFFにしてモバイル通信で招待URLを直接開く",
      "新規ユーザー限定",
      "日本に居住している方が対象",
      "招待コードの入力はアプリのインストール後24時間以内"
    ],
    "deadline": null,
    "verified": "2026-11-24",
    "category": "sns-video",
    "categoryLabel": "SNS・動画",
    "title": "TikTokの招待コード 284097117｜新規登録で6,000円分の報酬獲得チャンス",
    "description": "世界中で人気のショート動画アプリ。新規登録＋条件達成で6,000円分の報酬獲得チャンスがあります。登録時はWi-FiをOFFにしてモバイル通信で招待URLを直接開くのがコツ。",
    "image": "/assets/cards/s01-card-tiktok.webp",
    "icon": "T",
    "color": "#111111"
  },
  {
    "slug": "tiktok-lite",
    "name": "TikTok Lite",
    "code": "890270647",
    "friendCode": null,
    "url": "https://lite.tiktok.com/t/ZS95eCoMwcGnP-vqbvO/",
    "officialSite": null,
    "benefit": "1,400円分（登録のみ）／2,750円分（14日連続チェックイン・併用不可）",
    "conditions": [
      "1,400円分（登録のみ）／2,750円分（14日連続チェックイン）は併用不可で分離併記",
      "登録時はWi-FiをOFFにしてモバイル通信で招待URLを直接開く",
      "18歳以上が対象",
      "1端末につき1アカウントまで",
      "アプリバージョン21.0.0以上が必要"
    ],
    "deadline": null,
    "verified": "2026-11-24",
    "category": "sns-video",
    "categoryLabel": "SNS・動画",
    "title": "TikTok Liteの招待コード 890270647｜1,400円分（登録のみ）／2,750円分（14日連続チェックイン・併用不可）",
    "description": "TikTokの軽量版。動画視聴などでコツコツポイントが貯まるポイ活向きアプリです。本家TikTokと両方登録するのもOK。",
    "image": "/assets/cards/s01-card-tiktok-lite.webp",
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
    "benefit": "13,000円分（乗り換え）／12,000円分（乗り換え以外）（＋α U-NEXT初回5,000円分）",
    "conditions": [
      "他社から乗り換え（MNP）なら13,000円分、乗り換え以外なら12,000円分",
      "初めてお申し込みされる方限定",
      "紹介リンクから楽天IDでログインし、翌々月末日までに申し込み、利用開始後に、申し込んだ回線で Rakuten Link アプリから10秒以上の発信通話",
      "ポイントは期間限定・6か月有効・3回分割で付与",
      "＋α：Rakuten最強U-NEXT初回・エントリー・3カ月利用で5,000円分（紹介分と合わせて乗り換え18,000円分／乗り換え以外17,000円分、分離表記）"
    ],
    "deadline": null,
    "verified": "2026-11-28",
    "category": "payment-bank",
    "categoryLabel": "決済・銀行",
    "title": "楽天モバイルの紹介キャンペーン｜乗り換えなら13,000円分・乗り換え以外なら12,000円分",
    "description": "初めてお申し込みされる方限定の紹介キャンペーン。料金が安くて電波も良い！と評判のプランです。他社から乗り換え（MNP）なら13,000円分、乗り換え以外なら12,000円分。",
    "image": "/assets/cards/s01-card-rakuten-mobile.webp",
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
    "benefit": "300円分（＋α 12〜18歳は合計500円分）",
    "conditions": [
      "紹介コード入力と1,000円以上の決済で、紹介者・被紹介者それぞれ300円分",
      "コード入力と決済はどちらも新規登録から60日以内（期限は登録日時の59日23時間59分後）",
      "特典は、紹介された側の条件達成の翌日から起算して30日後に付与",
      "1,000円以上の決済は1回で行うこと（複数回の合算は対象外）",
      "対象の支払い方法は PayPay残高・PayPayポイント・PayPay残高カード・PayPayクレジット",
      "紹介した側は最大10名・3,000円分／月まで",
      "＋α：12〜18歳は本人確認完了で200円分追加（合計500円分）"
    ],
    "deadline": null,
    "verified": "2026-11-28",
    "category": "payment-bank",
    "categoryLabel": "決済・銀行",
    "title": "PayPayの紹介コード 02-49XLFP8｜紹介者・被紹介者それぞれ300円分",
    "description": "国内最大級のスマホ決済。コード入力と1,000円以上の決済で、紹介者・被紹介者それぞれ300円分。どちらも新規登録から60日以内が条件です。",
    "image": "/assets/cards/s01-card-paypay.webp",
    "icon": "P",
    "color": "#e8112d"
  },
  {
    "slug": "airwallet",
    "name": "エアウォレット",
    "code": "6nzih9k",
    "friendCode": null,
    "url": "https://coinplus.go.link/jH372",
    "officialSite": null,
    "benefit": "2,300円分（UFJ口座あり5,300円分）",
    "conditions": [
      "招待する側がキャンペーンにエントリーしていること",
      "招待された側がリクルートID連携と本人確認を完了すること",
      "内訳：招待300円分（COIN+残高）＋初回登録2,000Pontaポイントで2,300円分（累計15,000円チャージ条件）",
      "＋α分離：三菱UFJ銀行口座からの初回チャージで5,000円分（2,000Pontaとは二者択一、招待と合わせて5,300円分）",
      "期限は2026-12-21まで（本人確認審査完了まで）",
      "特典の加算は2027年1月下旬ごろ"
    ],
    "deadline": "新ラウンドは2026-12-21まで",
    "verified": "2026-11-24",
    "category": "payment-bank",
    "categoryLabel": "決済・銀行",
    "title": "エアウォレットの紹介コード 6nzih9k｜2,300円分（UFJ口座あり5,300円分）",
    "description": "銀行口座間の送金が手数料無料でできる便利なアプリ。登録は無料、スマホひとつで簡単に利用できます。紹介リンクから登録すると2,300円分（UFJ口座あり5,300円分）がもらえます（招待300円分＋初回登録2,000Ponta、UFJ口座ありは5,300円分）。",
    "image": "/assets/cards/s01-card-airwallet.webp",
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
    "conditions": [
      "アプリをインストールして、登録時に招待コードを入力",
      "ポイントは登録完了から14日後までに付与",
      "ポイントの有効期間は獲得日を含めて30日間",
      "登録完了後は招待コードの入力・変更はできない",
      "以前に登録した電話番号・メールアドレスは対象外"
    ],
    "deadline": null,
    "verified": "2026-11-28",
    "category": "payment-bank",
    "categoryLabel": "決済・銀行",
    "title": "メルカリの招待コード HKRDNM｜500円分お得にお買い物できる招待特典",
    "description": "国内最大級のフリマアプリ。アプリをインストールして登録時に招待コードを入力するだけで500円分お得にお買い物できます。",
    "image": "/assets/cards/s01-card-mercari.webp",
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
    "benefit": "500円分（＋α 初回購入で100限定コイン）",
    "conditions": [
      "新規登録後24時間以内に招待コードを入力すると、招待した人・された人の両方に500円分",
      "＋α：初回コイン購入で100限定コイン（紹介した側も、友達の初回購入で100コイン）",
      "ポイントの有効期限は獲得日から30日間"
    ],
    "deadline": null,
    "verified": "2026-11-24",
    "category": "others",
    "categoryLabel": "その他",
    "title": "オリくじの招待コード AZ3pOY｜入力で500円分",
    "description": "0円でも楽しめるオンラインオリパ。招待コード入力で500円分プレゼント。さらに友達がショップで何かを購入すると、追加で引けるチャンスもあります。",
    "image": "/assets/cards/s01-card-orikuji.webp",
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
    "benefit": "初回チャージ90%OFF＋初回課金で500コイン＋LINE友だち追加で300コイン（＋α 招待経由・累計1,000円利用で300コイン）",
    "conditions": [
      "登録は無料",
      "初回チャージ90%OFF",
      "7日間ガチャ実施中",
      "＋α：招待コード経由で累計1,000円以上利用すると300コイン（1人1回）",
      "紹介した側は、友達の利用額の1%をコインで還元",
      "初回課金で500コイン無料",
      "LINE友だち追加で300コインプレゼント"
    ],
    "deadline": null,
    "verified": "2026-11-23",
    "category": "others",
    "categoryLabel": "その他",
    "title": "ポケカツの招待コード 2BGZ325P｜初回チャージ90%OFFのオンラインオリパ",
    "description": "新規オープンしたオンラインオリパ。目玉はスロットガチャ。登録は無料、初回チャージは90%OFF。7日間ガチャも実施中です。",
    "image": "/assets/cards/s01-card-pokekatsu.webp",
    "icon": "ポ",
    "color": "#7048e8"
  },
  {
    "slug": "sampo",
    "name": "サンポ",
    "code": "GTKZ6E",
    "friendCode": null,
    "url": "https://www.sampo.cash/r/GTKZ6E",
    "officialSite": "https://www.sampo.cash/ja",
    "benefit": "4,000pt",
    "conditions": [
      "招待コード入力で4,000pt（110pt≒1円）",
      "1,000歩ごとに宝箱",
      "交換は33,000pt（300円分）からPayPay・楽天ポイント・Amazonギフト券など"
    ],
    "deadline": null,
    "verified": "2026-11-24",
    "category": "new-apps",
    "categoryLabel": "新アプリ",
    "title": "サンポの招待コード GTKZ6E｜歩くだけで4,000pt・1,000歩ごとに宝箱",
    "description": "歩くだけでポイントが貯まる無料アプリ。毎日の通勤・通学・お散歩がそのままポイ活になります。1,000歩ごとに宝箱が届くので、歩くのが楽しみになります。",
    "image": "/assets/cards/s01-card-sampo.webp",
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
    "conditions": [
      "招待コード入力＋ブタップ10回＋アカウント作成で500pt",
      "交換は3,000pt（300円分）から13種類、レートは10pt＝1円"
    ],
    "deadline": null,
    "verified": "2026-11-24",
    "category": "new-apps",
    "categoryLabel": "新アプリ",
    "title": "ぶたまるの招待コード JUTN9FH｜500pt・歩かなくてもできるポイ活",
    "description": "ぶたの風船をタップして短いCMを見るだけでポイントが貯まるアプリ。歩かなくてもOKなので、スキマ時間に気軽にポイ活できます。",
    "image": "/assets/cards/s01-card-butamaru.webp",
    "icon": "ぶ",
    "color": "#f06595"
  },
  {
    "slug": "dips",
    "name": "dipsファーム",
    "code": "MEAPOI",
    "friendCode": "9RNR7N",
    "url": "https://dips.underduck.io/farm/invite",
    "officialSite": null,
    "benefit": "水1,000g＋高級肥料15個＋コイン10枚",
    "conditions": [
      "公式インフルエンサーコードMEAPOIを登録から24時間以内に入力すると、水1,000g＋高級肥料10個",
      "友達招待コード9RNR7Nを入力すると、高級肥料5個＋コイン10枚（コインは2026-12-31まで）",
      "合計は水1,000g＋高級肥料15個＋コイン10枚（MEAPOI単独では水1,000g＋高級肥料10個と分離表記）",
      "2つのコードは入力欄が別で、両方入力すると特典が両方もらえる"
    ],
    "deadline": null,
    "verified": "2026-11-29",
    "category": "new-apps",
    "categoryLabel": "新アプリ",
    "title": "dipsファームの公式インフルエンサーコード MEAPOI＋友達コード 9RNR7N｜水1,000g＋高級肥料15個＋コイン10枚・育ててギフトカードに挑戦",
    "description": "好きな作物を選んで毎日水をあげて育てると本物のギフトカードに挑戦できる無料ゲーム。公式インフルエンサーコードMEAPOIと友達コード9RNR7Nの両方入力で、水1,000g＋高級肥料15個＋コイン10枚（MEAPOIで水1,000g＋高級肥料10個、友達コードで高級肥料5個＋コイン10枚）。登録から24時間以内にコードを入力してください。",
    "image": "/assets/cards/s01-card-dips.webp",
    "icon": "d",
    "color": "#66a80f"
  },
  {
    "slug": "ecnavi",
    "name": "ECナビ",
    "code": "4o3cz",
    "friendCode": null,
    "url": "https://ecnavi.jp/invite/?id=4o3cz",
    "officialSite": "https://ecnavi.jp/",
    "benefit": "1,150円相当",
    "conditions": [
      "内訳：紹介経由登録＋90日以内に本人認証で1,500pt（150円相当）",
      "＋α：2026-12-31までの登録で、登録月の翌月末までにポイント交換するとAmazonギフトカード1,000円分（合計1,150円相当）",
      "ポイント加算は、友達は本人認証完了後すぐ、紹介者は翌月中旬",
      "10pt＝1円"
    ],
    "deadline": null,
    "verified": "2026-11-29",
    "category": "point-sites",
    "categoryLabel": "ポイントサイト",
    "title": "ECナビの紹介コード 4o3cz｜1,150円相当",
    "description": "紹介経由で登録し、90日以内に本人認証を完了すると1,500pt（150円相当、10pt＝1円）。12月登録＋翌月末までのポイント交換でAmazonギフトカード1,000円分が付き、合計1,150円相当です。",
    "image": "/assets/cards/s01-card-ecnavi.webp",
    "icon": "E",
    "color": "#f08c00"
  },
  {
    "slug": "pointtown",
    "name": "ポイントタウン",
    "code": "jYVXibYALfx2P",
    "friendCode": null,
    "url": "https://www.pointtown.com/registration?intrid=jYVXib8GpEBSJ",
    "officialSite": "https://www.pointtown.com/",
    "benefit": "2,000円分",
    "conditions": [
      "友達が登録から60日以内に電話番号認証＋300円分以上獲得すると、紹介者に300円分",
      "友達が入会月の翌々月末までに承認済み対象案件で5,000円分以上獲得すると、紹介者500円分／友達2,000円分のミッション特典",
      "レートは1pt＝1円",
      "紹介投稿には「#PR」等の広告表記が必須"
    ],
    "deadline": null,
    "verified": "2026-11-29",
    "category": "point-sites",
    "categoryLabel": "ポイントサイト",
    "title": "ポイントタウンの紹介コード jYVXibYALfx2P｜2,000円分",
    "description": "入会月の翌々月末までに承認済み対象案件で5,000円分以上を獲得すると、友達に2,000円分のミッション特典。1pt＝1円で、紹介コードはアプリ用です。",
    "image": "/assets/cards/s01-card-pointtown.webp",
    "icon": "ポ",
    "color": "#e64980"
  },
  {
    "slug": "gendama",
    "name": "げん玉",
    "code": "4djvrxd2",
    "friendCode": null,
    "url": "https://www.gendama.jp/invite/?frid=7578477&ref=90000-url",
    "officialSite": "https://www.gendama.jp/",
    "benefit": "600円分",
    "conditions": [
      "入会で即時1,000pt（100円分）",
      "登録後30日以内のミッションクリアで5,000pt（500円分）、合計6,000pt＝600円分（10pt＝1円）",
      "SNSアカウントで登録した場合は紹介コードを入力できない（メールアドレス登録が必要）"
    ],
    "deadline": null,
    "verified": "2026-11-29",
    "category": "point-sites",
    "categoryLabel": "ポイントサイト",
    "title": "げん玉の紹介コード 4djvrxd2｜600円分（入会100円分＋ミッション500円分）",
    "description": "入会で即時1,000pt（100円分）、登録後30日以内のミッションクリアで5,000pt（500円分）、合計600円分（10pt＝1円）。紹介コード入力にはメールアドレスでの登録が必要です。",
    "image": "/assets/cards/s01-card-gendama.webp",
    "icon": "げ",
    "color": "#2f9e44"
  },
  {
      "slug": "usapo",
      "name": "うさポ",
      "code": "KJQLYYWF",
      "friendCode": null,
      "url": "https://usapo.go.link?adj_t=1x12x5nh_1xwcb02d",
      "officialSite": null,
      "benefit": "2,050円相当",
      "conditions": [
          "会員登録で50円相当",
          "条件達成で2,000円相当（「お得」案件で累計5,000円相当を獲得）",
          "招待コードは初回起動時に入力（後からは入力できません）",
          "Web版の紹介リンクとは併用できません"
      ],
      "deadline": null,
      "verified": "2026-12-11",
      "category": "new-apps",
      "categoryLabel": "新アプリ",
      "title": "うさポの招待コード KJQLYYWF｜2,050円相当（登録50円相当＋条件達成2,000円相当）",
      "description": "歩数やゲーム、案件でコインが貯まるポイ活アプリ。招待コード入力と会員登録で50円相当、条件達成で2,000円相当、合計2,050円相当です。コードは初回起動時に入力してください。",
      "image": "/assets/cards/s01-card-usapo.webp",
      "icon": "う",
      "color": "#e8590c"
  },
  {
      "slug": "trima",
      "name": "トリマ",
      "code": "vqSvgsY5T",
      "friendCode": null,
      "url": "https://trima.go.link/get",
      "officialSite": null,
      "benefit": "5,000マイル",
      "conditions": [
          "招待コード入力＋会員登録・電話番号認証で5,000マイル",
          "電話番号認証必須",
          "招待コードは初回起動時に入力"
      ],
      "deadline": null,
      "verified": "2026-12-11",
      "category": "new-apps",
      "categoryLabel": "新アプリ",
      "title": "トリマの招待コード vqSvgsY5T｜5,000マイル",
      "description": "移動や歩数でマイルが貯まるポイ活アプリ。招待コード入力と会員登録・電話番号認証で5,000マイルがもらえます。コードは初回起動時に入力してください。",
      "image": "/assets/cards/s01-card-trima.webp",
      "icon": "ト",
      "color": "#1971c2"
  },
  {
      "slug": "npopo",
      "name": "ンポポ",
      "code": "418940",
      "friendCode": null,
      "url": "https://app.adjust.com/24i1qk6k",
      "officialSite": null,
      "benefit": "2,000pt",
      "conditions": [
          "招待コード入力で2,000pt",
          "会員登録から3日以内にコード入力",
          "100pt＝1円"
      ],
      "deadline": null,
      "verified": "2026-12-11",
      "category": "new-apps",
      "categoryLabel": "新アプリ",
      "title": "ンポポの招待コード 418940｜2,000pt",
      "description": "歩数や移動でポイントが貯まるポイ活アプリ。会員登録から3日以内に招待コードを入力すると2,000ptがもらえます。",
      "image": "/assets/cards/s01-card-npopo.webp",
      "icon": "ン",
      "color": "#2b8a3e"
  }
];
