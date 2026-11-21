// Every fixed piece of text on the site, in Japanese and English.
//
// Used in two places:
//   - page templates, through the {% t "key" %} shortcode (eleventy.config.js)
//   - browser code, through t() and bilingual() below
// Both languages are always in the page; CSS shows the selected one
// (see "Language" in base.css). Missing English falls back to Japanese.

export const STRINGS = {
  // Page titles
  "page.home": { ja: "ホーム", en: "Home" },
  "page.works": { ja: "すべての作品", en: "All works" },
  "page.product": { ja: "作品", en: "Product" },
  "page.cart": { ja: "カート", en: "Cart" },
  "page.contact": { ja: "お問い合わせ", en: "Contact" },
  "page.journal": { ja: "ジャーナル", en: "Journal" },

  // Header and footer
  "announcement": { ja: "お知らせ文（仮）", en: "Announcement text placeholder" },
  "nav.home": { ja: "ホーム", en: "Home" },
  "nav.works": { ja: "作品", en: "Works" },
  "nav.about": { ja: "凪青磁について", en: "About" },
  "nav.journal": { ja: "ジャーナル", en: "Journal" }, // articles and news together
  "nav.contact": { ja: "お問い合わせ", en: "Contact" },
  "nav.cart": { ja: "カート", en: "Cart" },
  "nav.account": { ja: "アカウント", en: "Account" },
  "footer.text": { ja: "© フッター文（仮）", en: "© Footer text placeholder" },
  "footer.shipping": { ja: "配送・返品", en: "Shipping & Returns" },
  "footer.legal": { ja: "特定商取引法に基づく表記", en: "Legal Notice" },
  "footer.privacy": { ja: "プライバシーポリシー", en: "Privacy Policy" },

  // Home page (tagline and about text are draft copy for the client to confirm)
  "home.tagline": { ja: "風のやんだ水面のように、静かな青を。", en: "Quiet celadon, like water when the wind has stilled." },
  "home.lead": {
    ja: "凪青磁は、深い釉の色と端正なかたちをそなえた青磁を選び、お届けしています。眺めて愉しみ、日々の暮らしにも寄り添う器を。",
    en: "Nagi Seiji selects celadon of deep glaze and refined form: pieces to admire, and to live with every day.",
  },
  "home.worksEyebrow": { ja: "作品", en: "Works" },
  "home.worksTitle": { ja: "おすすめの作品", en: "Featured works" },
  "home.aboutEyebrow": { ja: "凪青磁について", en: "About" },
  "home.aboutText": {
    ja: "「凪」は、風がおさまり、水面が静まりかえるひととき。その穏やかさを名に込めて、青磁の器を一点ずつ選んでいます。",
    en: "“Nagi” is the moment the wind dies down and the water falls still. We chose the name for that calm, and select each celadon piece with it in mind.",
  },
  "home.aboutLink": { ja: "> 凪青磁について", en: "> About Nagi Seiji" },
  "home.journalEyebrow": { ja: "ジャーナル", en: "Journal" },
  "home.journalTitle": { ja: "読みものとお知らせ", en: "Stories and news" },

  // About page
  "about.eyebrow": { ja: "凪青磁について", en: "About" },

  // Journal
  "journal.eyebrow": { ja: "ジャーナル", en: "Journal" },
  "journal.title": { ja: "読みものとお知らせ", en: "Stories and news" },
  "journal.all": { ja: "すべて", en: "All" },
  "journal.allLink": { ja: "> ジャーナル一覧", en: "> All entries" },
  "journal.empty": { ja: "該当する記事はありません。", en: "No entries found." },

  // Product page
  "product.taxIncluded": { ja: "税込", en: "Tax included." },
  "product.addToCart": { ja: "カートに入れる", en: "Add to Cart" },
  "product.added": { ja: "カートに追加しました", en: "Added to Cart" },
  "product.contactLine": { ja: "この作品についてのお問い合わせは、お気軽にどうぞ。", en: "Please feel free to contact us about this piece." },
  "product.contactLink": { ja: "> お問い合わせ", en: "> Contact" },
  "product.collection": { ja: "コレクション", en: "Collection" },
  "product.notFound": { ja: "作品が見つかりませんでした。", en: "This piece could not be found." },
  "meta.maker": { ja: "作家", en: "Maker" },
  "meta.size": { ja: "サイズ", en: "Size" },
  "meta.material": { ja: "素材", en: "Material" },
  "meta.seal": { ja: "落款", en: "Seal" },
  "meta.box": { ja: "箱", en: "Box" },
  "meta.leadTime": { ja: "納期", en: "Lead time" },
  "meta.care": { ja: "お手入れ", en: "Care" },

  // Cart page
  "cart.title": { ja: "カート", en: "Cart" },
  "cart.empty": { ja: "カートに商品はありません。", en: "Your cart is empty." },
  "cart.browse": { ja: "> 作品を見る", en: "> Browse works" },
  "cart.remove": { ja: "削除", en: "Remove" },
  "cart.decrease": { ja: "数量を減らす", en: "Decrease quantity" },
  "cart.increase": { ja: "数量を増やす", en: "Increase quantity" },
  "cart.subtotal": { ja: "小計（税込）", en: "Subtotal (tax included)" },
  "cart.shippingNote": { ja: "送料はご購入手続きの際に計算されます。", en: "Shipping is calculated at checkout." },
  "cart.checkout": { ja: "ご購入手続きへ", en: "Checkout" },

  // Contact page
  "contact.title": { ja: "お問い合わせ", en: "Contact" },
  "contact.intro": { ja: "[お問い合わせについての案内文]", en: "[Introduction to contacting the shop]" },
  "contact.email": { ja: "メール", en: "Email" },
  "contact.phone": { ja: "電話", en: "Phone" },
  "contact.hours": { ja: "受付時間", en: "Hours" },
  "contact.address": { ja: "所在地", en: "Address" },
  "contact.instagram": { ja: "Instagram", en: "Instagram" },
  "contact.youtube": { ja: "YouTube", en: "YouTube" },

  // Works page
  "works.eyebrow": { ja: "作品", en: "Works" },
  "works.title": { ja: "すべての作品", en: "All works" },
  "works.collection": { ja: "コレクション", en: "Collection" },
  "works.empty": { ja: "該当する作品はありません。", en: "No works found." },
  "works.search": { ja: "作品を検索", en: "Search works" },
  "works.allLink": { ja: "> すべての作品", en: "> All works" },
};

export const LANGS = ["ja", "en"];

export function lookup(key) {
  const entry = STRINGS[key];
  if (!entry) throw new Error(`Unknown text key "${key}" (add it to assets/js/i18n.js)`);
  return { ja: entry.ja, en: entry.en || entry.ja };
}

// ---------- Browser helpers ----------

// Two spans, one per language. Missing English falls back to Japanese.
export function bilingual(ja, en) {
  const fragment = document.createDocumentFragment();
  for (const [lang, value] of [["ja", ja], ["en", en || ja]]) {
    const span = document.createElement("span");
    span.className = "i18n";
    span.lang = lang;
    span.textContent = value;
    fragment.append(span);
  }
  return fragment;
}

export function t(key) {
  const { ja, en } = lookup(key);
  return bilingual(ja, en);
}

// One block per language, each built by `build(text)`. For content that
// is more than a line of text, like a description split into paragraphs.
export function bilingualBlock(ja, en, build) {
  const fragment = document.createDocumentFragment();
  for (const [lang, value] of [["ja", ja], ["en", en || ja]]) {
    const div = document.createElement("div");
    div.className = "i18n";
    div.lang = lang;
    div.append(...build(value));
    fragment.append(div);
  }
  return fragment;
}
