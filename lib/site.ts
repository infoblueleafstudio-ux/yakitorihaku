/**
 * 店舗情報の一元管理ファイル
 * ------------------------------------------------------------
 * サイト内のすべての表記・予約リンク・検索エンジン向け構造化データは
 * ここから読み込まれます。店舗情報が変わったらこのファイルだけ直せばOK。
 *
 * ⚠️ TODO と書かれた項目は、公開前に必ず実際の情報に差し替えてください。
 *    空文字のままの項目は、サイト上で自動的に非表示になります。
 */
export const site = {
  /**
   * デモ（提案用）モード
   * true の間は：検索エンジンに載せない／画面に「提案用デモ」の表示を出す／住所を町名までにする
   * オーナー様のOKが出て本番公開するときに false にしてください。
   */
  isDemo: true,

  /** 正式店名 */
  name: "やきとり 箔",
  nameKana: "やきとり はく",
  nameEn: "Yakitori HAKU",
  area: "川越",

  /** 公開URL（独自ドメインを取得したら差し替え） */
  url: "https://yakitorihaku.vercel.app",

  /** 検索結果・SNSシェアで表示される説明文（120字前後が目安） */
  description:
    "川越・新富町の焼鳥専門店「やきとり 箔」。備長炭で一本ずつ焼き上げる串と、落ち着いたカウンター・テーブル席。おまかせ串コースは2,420円から。デート・記念日・接待、おひとりさまにも。",

  catch: "静寂が、すべてを研ぎ澄ます。",
  catchEn: "Silence sharpens everything.",

  // ── 住所・連絡先 ──────────────────────────────
  postalCode: "350-0043",
  region: "埼玉県",
  locality: "川越市",
  street: "新富町", // TODO: 本番公開時は番地・建物名まで正確に（例: "新富町1-2-3 ○○ビル1F"）
  /** 例: "049-000-0000"。空なら電話ボタンを非表示 */
  tel: "", // TODO
  /** 例: "本川越駅より徒歩3分"。空なら非表示 */
  accessNote: "", // TODO

  // ── 営業情報 ─────────────────────────────────
  hours: "17:00〜23:00（L.O. 22:30）",
  closed: "月曜日・第二火曜日",
  /** 構造化データ用（schema.org openingHoursSpecification） */
  openingHours: [
    { days: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "17:00", closes: "23:00" },
  ],
  priceRange: "¥3,000〜¥5,000", // TODO: 実際の客単価に合わせて
  /** 席数・喫煙・支払い方法など。空の項目は非表示 */
  seats: "", // TODO: 例 "カウンター8席／テーブル16席"
  smoking: "", // TODO: 例 "全席禁煙"
  payment: "", // TODO: 例 "各種カード・QR決済可"

  // ── 外部リンク ───────────────────────────────
  /** 予約ページ（ホットペッパー・食べログ・TableCheck 等の店舗ページURL） */
  reserveUrl: "https://www.hotpepper.jp/index.html", // TODO: 店舗の予約ページURLに差し替え
  /** Instagram等。空なら非表示 */
  instagram: "", // TODO: 例 "https://www.instagram.com/xxxx/"
  /** Googleマップ検索キーワード（Googleビジネスプロフィール名と一致させると確実） */
  mapQuery: "やきとり 箔 川越 新富町",
};

export const fullAddress = site.isDemo
  ? `${site.region}${site.locality}${site.street}`
  : `〒${site.postalCode} ${site.region}${site.locality}${site.street}`;
export const telHref = site.tel ? `tel:${site.tel.replace(/[^0-9+]/g, "")}` : "";
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&hl=ja&z=17&output=embed`;

/** おまかせコース（トップページ・お品書き共通） */
export const courses = [
  {
    name: "おまかせ 八本",
    price: "2,420",
    note: "串8本・1名様目安",
    desc: "その日いちばんの部位を、焼き手が順番を考えてお出しします。はじめての方にも。",
    img: "/images/osusume1.jpg",
  },
  {
    name: "おまかせ 十四本",
    price: "3,850",
    note: "串14本・2名様目安",
    desc: "定番から希少部位まで。お二人でゆっくり味わう、箔の看板コース。",
    img: "/images/osusume.jpg",
    featured: true,
  },
] as const;

/** トップに載せる「おすすめの串」 */
export const signatureSkewers = [
  { name: "つくね 月見", price: "380", desc: "濃厚な卵黄にくぐらせて", img: "/images/menu2.jpg" },
  { name: "もも", price: "330", desc: "炭の香りと弾ける肉汁", img: "/images/menu4.jpg" },
  { name: "ささみ", price: "330", desc: "しっとり半生、薬味を添えて", img: "/images/menu3.jpg" },
  { name: "ねぎま", price: "330", desc: "甘いねぎと交互に", img: "/images/menu6.jpg" },
  { name: "せせり", price: "330", desc: "よく動く首肉の弾力", img: "/images/menu7.jpg" },
  { name: "砂肝", price: "330", desc: "小気味よい歯ざわり", img: "/images/menu1.jpg" },
] as const;

export const navItems = [
  { href: "/#concept", label: "想い", en: "Concept" },
  { href: "/#course", label: "コース", en: "Course" },
  { href: "/#menu", label: "おすすめ", en: "Signature" },
  { href: "/#space", label: "空間", en: "Space" },
  { href: "/#access", label: "アクセス", en: "Access" },
  { href: "/menu", label: "お品書き", en: "Menu" },
] as const;
