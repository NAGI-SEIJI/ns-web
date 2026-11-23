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
  "page.register": { ja: "会員登録", en: "Create an account" },
  "page.login": { ja: "ログイン", en: "Log in" },
  "page.account": { ja: "マイページ", en: "My account" },
  "page.notFound": { ja: "ページが見つかりません", en: "Page not found" },

  // 404 page
  "notFound.title": { ja: "ページが見つかりません", en: "Page not found" },
  "notFound.text": {
    ja: "お探しのページは移動または削除されたか、アドレスが間違っている可能性があります。",
    en: "The page you're looking for may have moved or been removed, or the address may be mistyped.",
  },
  "notFound.home": { ja: "> トップページへ", en: "> Back to the home page" },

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

  // Member registration
  "member.registerTitle": { ja: "会員登録", en: "Create an account" },
  "member.registerLead": {
    ja: "以下の項目をご入力ください。ご登録のメールアドレスに確認メールをお送りします。",
    en: "Fill in the form below. We'll send a confirmation email to the address you enter.",
  },
  "member.section.account": { ja: "アカウント", en: "Account" },
  "member.section.name": { ja: "お名前", en: "Name" },
  "member.section.address": { ja: "ご住所", en: "Address" },
  "member.section.contact": { ja: "連絡先", en: "Contact" },
  "member.optional": { ja: "任意", en: "Optional" },
  "member.email": { ja: "メールアドレス", en: "Email" },
  "member.password": { ja: "パスワード", en: "Password" },
  "member.passwordHint": { ja: "8文字以上", en: "At least 8 characters" },
  "member.passwordConfirm": { ja: "パスワード（確認）", en: "Confirm password" },
  "member.familyName": { ja: "姓", en: "Family name" },
  "member.givenName": { ja: "名", en: "Given name" },
  "member.familyKana": { ja: "セイ（フリガナ）", en: "Family name (furigana)" },
  "member.givenKana": { ja: "メイ（フリガナ）", en: "Given name (furigana)" },
  "member.country": { ja: "国・地域", en: "Country / Region" },
  "member.postalJp": { ja: "郵便番号", en: "Postal code" },
  "member.postalIntl": { ja: "郵便番号", en: "Postal / ZIP code" },
  "member.postalExample": { ja: "例：100-0001", en: "e.g. 100-0001" },
  "member.postalHint": { ja: "入力すると都道府県と市区町村が自動で入ります", en: "Fills in the prefecture and city for you" },
  "member.regionJp": { ja: "都道府県", en: "Prefecture" },
  "member.regionIntl": { ja: "州・県・地域", en: "State / Province / Region" },
  "member.cityJp": { ja: "市区町村", en: "City / Ward" },
  "member.cityIntl": { ja: "市町村", en: "City / Town" },
  "member.line1Jp": { ja: "町名・番地", en: "Street and number" },
  "member.line1Intl": { ja: "住所1", en: "Address line 1" },
  "member.line2Jp": { ja: "建物名・部屋番号", en: "Building and room" },
  "member.line2Intl": { ja: "住所2", en: "Address line 2" },
  "member.phone": { ja: "電話番号", en: "Phone" },
  "member.phoneExample": { ja: "例：03-1234-5678", en: "e.g. +81 3-1234-5678" },
  "member.agreeBefore": { ja: "", en: "I agree to the " },
  "member.agreeLink": { ja: "プライバシーポリシー", en: "Privacy Policy" },
  "member.agreeAfter": { ja: "に同意します", en: "" },
  "member.registerSubmit": { ja: "登録する", en: "Create account" },
  "member.sending": { ja: "送信中…", en: "Sending…" },
  "member.toLogin": { ja: "> すでに会員の方はこちら", en: "> Already a member? Log in" },
  "member.doneTitle": { ja: "確認メールを送信しました", en: "Check your email" },
  "member.doneBefore": { ja: "", en: "We've sent a confirmation email to " },
  "member.doneAfter": {
    ja: " 宛に確認メールを送信しました。メール内のリンクを開いて、登録を完了してください。",
    en: ". Open the link in it to finish creating your account.",
  },
  // Login
  "member.loginTitle": { ja: "ログイン", en: "Log in" },
  "member.loginSubmit": { ja: "ログイン", en: "Log in" },
  "member.forgot": { ja: "パスワードをお忘れの方", en: "Forgot your password?" },
  "member.resetSent": {
    ja: "ご登録のあるメールアドレスの場合、パスワード再設定用のメールを送信しました。",
    en: "If there's an account for that address, we've sent a password reset email.",
  },
  "member.toRegister": { ja: "> 新規会員登録はこちら", en: "> New here? Create an account" },

  // Account page
  "member.accountTitle": { ja: "マイページ", en: "My account" },
  "member.loading": { ja: "読み込み中…", en: "Loading…" },
  "member.unconfirmedTitle": { ja: "メールアドレスの確認が必要です", en: "Please confirm your email" },
  "member.unconfirmedBefore": { ja: "", en: "We sent a confirmation email to " },
  "member.unconfirmedAfter": {
    ja: " 宛にお送りした確認メールのリンクを開いてから、下のボタンを押してください。",
    en: ". Open the link in it, then press the button below.",
  },
  "member.checkConfirmed": { ja: "確認しました", en: "I've confirmed it" },
  "member.stillUnconfirmed": { ja: "まだ確認が完了していません。メール内のリンクを開いてください。", en: "Not confirmed yet. Please open the link in the email." },
  "member.resend": { ja: "確認メールを再送する", en: "Send the email again" },
  "member.resent": { ja: "確認メールを再送しました。", en: "We've sent the email again." },
  "member.signedInAs": { ja: "ログイン中のメールアドレス", en: "Signed in as" },
  "member.missingProfile": { ja: "ご登録情報が見つかりませんでした。以下にご入力ください。", en: "We couldn't find your details. Please fill them in below." },
  "member.save": { ja: "保存する", en: "Save changes" },
  "member.saved": { ja: "保存しました。", en: "Saved." },
  "member.logout": { ja: "ログアウト", en: "Log out" },
  "member.retry": { ja: "> 再読み込み", en: "> Try again" },
  "member.section.login": { ja: "ログイン情報", en: "Login details" },
  "member.changeEmail": { ja: "メールアドレスの変更", en: "Change email address" },
  "member.newEmail": { ja: "新しいメールアドレス", en: "New email address" },
  "member.currentPassword": { ja: "現在のパスワード", en: "Current password" },
  "member.changeEmailSubmit": { ja: "確認メールを送信する", en: "Send confirmation" },
  "member.emailChangeSent": {
    ja: "新しいメールアドレス宛に確認メールを送信しました。メール内のリンクを開くと変更が完了します。完了後は、新しいメールアドレスで再度ログインしてください。",
    en: "We've sent a confirmation to the new address. The change takes effect once you open the link in it; then log in again with the new address.",
  },
  "member.changePassword": { ja: "パスワードの変更", en: "Change password" },
  "member.newPassword": { ja: "新しいパスワード", en: "New password" },
  "member.newPasswordConfirm": { ja: "新しいパスワード（確認）", en: "Confirm new password" },
  "member.changePasswordSubmit": { ja: "パスワードを変更する", en: "Change password" },
  "member.passwordChanged": { ja: "パスワードを変更しました。", en: "Your password has been changed." },

  "member.error.required": { ja: "入力してください。", en: "Required." },
  "member.error.emailFormat": { ja: "メールアドレスの形式をご確認ください。", en: "Check the email address." },
  "member.error.passwordShort": { ja: "8文字以上で入力してください。", en: "Use at least 8 characters." },
  "member.error.passwordMismatch": { ja: "パスワードが一致しません。", en: "The passwords don't match." },
  "member.error.postal": { ja: "7桁の郵便番号を入力してください。", en: "Enter a 7-digit postal code." },
  "member.error.phone": { ja: "電話番号をご確認ください。", en: "Check the phone number." },
  "member.error.agree": { ja: "プライバシーポリシーへの同意が必要です。", en: "Please agree to the Privacy Policy." },
  "member.error.check": { ja: "入力内容をご確認ください。", en: "Please check the highlighted fields." },
  "member.error.notConfigured": { ja: "会員機能は現在準備中です。", en: "Member accounts are not available yet." },
  "member.error.emailInUse": { ja: "このメールアドレスは既に登録されています。", en: "This email address is already registered." },
  "member.error.invalidEmail": { ja: "メールアドレスの形式をご確認ください。", en: "Check the email address." },
  "member.error.weakPassword": { ja: "より複雑なパスワードを設定してください。", en: "Please choose a stronger password." },
  "member.error.tooMany": { ja: "しばらく時間をおいてから、再度お試しください。", en: "Too many attempts. Please wait and try again." },
  "member.error.network": { ja: "通信エラーが発生しました。接続をご確認ください。", en: "Network error. Please check your connection." },
  "member.error.wrongCurrentPassword": { ja: "現在のパスワードが正しくありません。", en: "The current password is incorrect." },
  "member.error.sameEmail": { ja: "現在と同じメールアドレスです。", en: "That's your current email address." },
  "member.error.badLogin": { ja: "メールアドレスまたはパスワードが正しくありません。", en: "Incorrect email or password." },
  "member.error.disabled": { ja: "このアカウントは現在ご利用いただけません。", en: "This account is not available." },
  "member.error.emailForReset": { ja: "メールアドレスを入力してから押してください。", en: "Enter your email address first." },
  "member.error.general": { ja: "登録できませんでした。時間をおいて再度お試しください。", en: "Something went wrong. Please try again later." },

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
  return { ja: entry.ja, en: entry.en ?? entry.ja }; // "" is a real (empty) translation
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
