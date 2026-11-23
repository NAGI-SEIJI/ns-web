# 凪青磁 ウェブサイト 引き継ぎ資料

本資料は、納品時点の凪青磁ウェブサイトについて、内容・仕組み・商品と写真の追加方法・利用しているアカウント・今後決定またはご用意いただく事項をまとめたものです。英語版は日本語版の後に続きます（[[#Nagi Seiji Website — Handover (English)|English version]]）。

- 公開中のサイト（独自ドメイン接続まで）：https://cliffy2000.github.io/ns-web/
- ソースコード：https://github.com/Cliffy2000/ns-web
- 使用予定のドメイン：aonagi-inc.com

---

## 目次

1. [[#1. 納品内容|納品内容]]
2. [[#2. 機能の詳細|機能の詳細]]
	- [[#2.1 サイト全体|2.1 サイト全体]] · [[#2.2 トップページ|2.2 トップページ]] · [[#2.3 作品一覧と検索|2.3 作品一覧と検索]] · [[#2.4 商品ページ|2.4 商品ページ]] · [[#2.5 写真|2.5 写真]] · [[#2.6 商品シート（content/products.csv）|2.6 商品シート]] · [[#2.7 設定シート（content/settings.csv）|2.7 設定シート]] · [[#2.8 カート|2.8 カート]] · [[#2.9 ジャーナル|2.9 ジャーナル]] · [[#2.10 凪青磁について・お問い合わせ・規約ページ|2.10 凪青磁について・お問い合わせ・規約ページ]] · [[#2.11 会員機能|2.11 会員機能]] · [[#2.12 公開の仕組み|2.12 公開の仕組み]]
3. [[#3. 商品と写真の追加方法|商品と写真の追加方法]]
4. [[#4. ショップのアカウントへ移管するもの|ショップのアカウントへ移管するもの]]
5. [[#5. カード決済申請における不正ログイン対策|カード決済申請における不正ログイン対策]]
6. [[#6. 今後の対応事項|今後の対応事項]]
7. [[#7. ご用意いただくコンテンツ|ご用意いただくコンテンツ]]
8. [[#8. 技術概要|技術概要]]

---

## 1. 納品内容

**ページ**

- トップ、作品一覧（全作品・検索・コレクション）、商品ページ、カート
- 凪青磁について、ジャーナル（読みもの・お知らせ）、ジャーナル各記事、お問い合わせ
- 配送・返品、特定商取引法に基づく表記、プライバシーポリシー（レイアウトのみ。本文はご用意いただくもの）
- 会員登録、ログイン、マイページ
- 404（ページが見つかりません）

**仕組み**

- 1つの表（`content/products.csv`）と、商品ごとの写真フォルダによる商品管理
- 変更のたびに写真を自動処理し、サイトを自動公開（GitHub Actions → GitHub Pages）
- サイト全体の日本語・英語対応
- 会員機能（Firebase）：確認メール付きの会員登録、ログイン、登録情報の表示・編集、メールアドレス・パスワードの変更
- データベースのセキュリティルールと、その自動テスト

本項に記載のない事項は、本件の範囲外です。納品後の変更は、別途のご相談となります。

---

## 2. 機能の詳細

### 2.1 サイト全体

**ヘッダー**
- 文字ロゴ「凪青磁 / NAGI SEIJI」（Shippori Mincho と Cormorant Garamond）。トップページへのリンクです。
- 左側に言語切り替え（JA / EN）、右側にアカウントとカートのアイコン。
- カートのアイコンには、カート内の点数が表示されます。別のタブでカートを変更した場合も、すぐに反映されます。
- メニュー：ホーム、作品、凪青磁について、ジャーナル、お問い合わせ。

**お知らせバー**
- ヘッダーの上の、短いお知らせ用の帯です。閉じるボタンで閉じると、その訪問中は閉じたままになり、次回の訪問時には再び表示されます。
- 文言：`src/assets/js/i18n.js` の `announcement`。

**スマートフォン表示**
- すべてのページがスマートフォンの画面に合わせて表示されます。スマートフォンでは、メニューが1つのメニューボタンにまとまり、押すと全画面のメニューが開きます（言語切り替えもその中にあります）。×ボタン、Escape キー、またはページを選ぶと閉じます。開いている間、後ろのページはスクロールしません。
- 長い商品名：カードでは最大2行まで表示し、それ以上は「…」で省略します（全体はマウスを重ねたときと商品ページで表示）。24文字を超える商品名は、商品ページで少し小さな文字にし、行の長さをそろえて表示します。

**フッター**
- ロゴ、連絡先（メールアドレス・Instagram・YouTube。設定シートから。空欄の項目は表示されません）、配送・返品／特定商取引法に基づく表記／プライバシーポリシーへのリンク、著作権表記。

**日本語と英語**
- メニュー、ボタン、項目名、メッセージ、ページタイトルなど、固定の文言はすべて日英の両方があり、1つのファイル（`src/assets/js/i18n.js`）にまとまっています。
- 選んだ言語は、ページを移動しても、次回の訪問時にも引き継がれます。初期設定は日本語です。
- 切り替えは即座に行われ、ページの再読み込みや、もう一方の言語が一瞬見えることはありません。
- 商品名・商品説明、ジャーナル記事、「凪青磁について」には、任意で英語版を用意できます。英語版がない場合は日本語が表示されます。
- 会員登録フォームの国名は、閲覧中の言語でブラウザが表示するため、翻訳した国名一覧を管理する必要はありません。

**文字組み**
- 本文：Jost（日本語部分は Zen Kaku Gothic New）。見出し：Cormorant Garamond（日本語部分は Shippori Mincho）。
- 日本語の文中に含まれる英字や数字（例：作品 K-03）は日本語の書体で表示し、かなと大きさをそろえます。
- 日本語は単語の途中ではなく、自然な文節の区切りで改行します（Chrome と Edge。その他のブラウザでは通常の改行）。

**ページが見つからない場合**
- 存在しないアドレスにアクセスすると、サイトのデザインに合わせたページを表示し、トップページと作品一覧へのリンクを案内します。

**更新の即時反映**
- スタイルとスクリプトのファイルには内容に応じた識別子が付くため、更新は次のページ表示から反映されます。変更のないファイルはブラウザのキャッシュがそのまま使われます。商品一覧は、表示のたびにサーバーへ更新の有無を確認します。

### 2.2 トップページ

- 上部のメイン写真（枠いっぱいに表示）。どの写真を使うかは設定シートの「トップ画像」で指定します（例：`K-18-4`）。
- キャッチコピーと短い紹介文。
- おすすめの作品：商品シートの先頭6件。シートの行の順番を変えると、表示される作品が変わります。
- ジャーナルの最新3件。
- 凪青磁の短い紹介と、「凪青磁について」へのリンク。

### 2.3 作品一覧と検索

- すべての商品をカードで表示：写真、区分（任意）、商品名、価格。
- **検索**：入力に合わせて絞り込みます。商品名（日英）、商品コード、コレクション名、区分、作家・制作者、素材が対象です。全角・半角（Ｗ１ と W1）、大文字・小文字は区別しません。複数の語を入力すると、すべてを含む商品が表示されます。検索内容はページのアドレスに保存されるため、再読み込みや「戻る」でも保持されます。
- **コレクション**：`works.html?collection=<コレクション名>` で、そのコレクションの商品のみを表示します（区分が「セット」の商品が先頭）。コレクション内でも検索できます。
- 該当する商品がない場合は、その旨を表示します。

### 2.4 商品ページ

- **写真ギャラリー**：メイン写真、前後の矢印（最後から最初へ循環）、位置を示す点、サムネイル（5枚表示。現在の写真に合わせてスクロール）。写真が1枚の商品では操作部分を表示せず、写真がない商品では枠線のみの仮の枠を表示します。
- **拡大表示**：暗い背景の上に、写真本来の縦横比で表示します。×、枠の外のクリック、または Escape キーで閉じます。
- 商品名の上に、コレクション名（コレクションへのリンク）と区分。
- 商品名、価格（税込）、「カートに入れる」ボタン。押すとボタン上に追加完了を短く表示します。
- **詳細**：作家・制作者、サイズ、素材、落款、箱、納期、お手入れ。記入のある項目のみ表示します。納期とお手入れが空欄の場合は、設定シートの既定の文言を表示します。
- 商品説明。シート内の空行で段落が分かれ、改行もそのまま反映されます。
- お問い合わせページへのリンク。
- **同じコレクションの作品**：同じコレクションの他の作品を表示します（セット商品が先頭）。
- 存在しない商品コードの場合は、その旨を表示します。商品ページのアドレスは `product.html?id=W1-01` の形式です。

### 2.5 写真

`content/images/` 内のすべての写真は、サイトの公開時に自動で処理されます。

- 写真に記録された向きの情報に従い、正しい向きに直します。
- 位置情報（スマートフォンが記録する GPS 情報など）を含む、すべての付加情報を削除します。
- WebP 形式で最大4サイズ（幅 480・960・1600・2400 ピクセル）に変換します。元の大きさより拡大することはありません。スマートフォンには小さなファイル、大きな画面には高精細なファイルが送られます。
- 写真の縁の色を読み取ります。

サイト上では、各写真は決まった形の枠の中に、切り取らずに全体を表示します。器の高台や口縁が切れることはありません。枠の余白は写真自体の縁の色で埋めるため、どのような縦横比の写真も整って並びます。読み込み中もこの色が表示されます。例外として、トップページのメイン写真は枠いっぱいに表示します。

写真は画面に入ってから読み込まれます。処理済みの写真は内容に応じた名前で保存されるため、同じ写真が二度処理されることはありません。

写真はサイト自体から配信しています。将来、画像配信サービス（CDN）に切り替える場合は、`src/assets/js/image-host.js` の1か所を変更します。

### 2.6 商品シート（content/products.csv）

1行が1商品です。行の順番が、サイト上の表示順になります。

| 列 | 必須 | 内容 |
|---|---|---|
| 商品名 | ○ | 商品名 |
| 価格 | ○ | 税込価格（円）。`12000`、`12,000`、`¥12,000`、`12000円` のいずれでも可 |
| 商品コード | ○ | 重複しないコード。英数字、`-`、`_` のみ（例：`W1-01`）。商品の写真フォルダ名、およびページのアドレスにも使われます |
| コレクション名 | | 同じ名前の商品が1つのコレクションになります |
| 区分 | | 任意のラベル。「セット」は、コレクション全体を1点として販売する行を表します |
| 作家・制作者 | | |
| サイズ | | 自由記述（例：径12cm × 高さ8cm） |
| 素材 | | |
| 落款 | | |
| 箱 | | 例：共箱 |
| 説明 | | 商品説明。空行で段落が分かれます |
| 納期 | | 空欄の場合は既定の文言 |
| お手入れ | | 空欄の場合は既定の文言 |
| 公開 | | 空欄で表示。「非公開」「非表示」「いいえ」「no」「false」「0」「×」「x」のいずれかで、行を消さずに非表示（英字は大文字・小文字を区別しません） |
| 商品名（英語） | | 英語の商品名。空欄の場合は日本語 |
| 説明（英語） | | 英語の商品説明。空欄の場合は日本語 |

- Excel で編集し、「CSV UTF-8」または Excel 標準の日本語 CSV のどちらで保存しても読み込めます。
- 商品コードと価格の全角英数字も読み込めます。商品名と説明は入力どおりに表示されます。
- `#` で始まる行は無視されます。
- **公開が止まる場合**（公開中のサイトはそのまま残ります）：商品名がない、価格が数字でない、商品コードに空白などの使えない文字がある、商品コードが重複している。エラーには、シートの行番号と商品コードが表示されます。
- **警告のみの場合**（公開は続行）：不明な列がある、写真フォルダのない商品がある（仮の枠で表示）、商品のない写真フォルダがある、コレクション名のない「セット」行がある。

### 2.7 設定シート（content/settings.csv）

| 項目 | 用途 |
|---|---|
| 納期（既定） | 商品ページの納期の既定の文言 |
| お手入れ（既定） | 商品ページのお手入れの既定の文言 |
| メールアドレス | お問い合わせページとフッター |
| 電話番号 | お問い合わせページ |
| 受付時間 | お問い合わせページ |
| 所在地 | お問い合わせページ |
| Instagram | お問い合わせページとフッター（URL はリンクになります） |
| YouTube | お問い合わせページとフッター（URL はリンクになります） |
| トップ画像 | トップページのメイン写真のファイル名（例：`K-18-4`） |

### 2.8 カート

- 閲覧者のブラウザに保存されるため、再読み込みや次回の訪問でも残ります。
- 保存されるのは商品コードと数量のみです。商品名と価格は常に最新の商品シートから表示されるため、価格を変更しても古い価格が残ることはなく、削除・非公開にした商品はカートから外れます。
- カートページ：写真、商品名、価格、数量（−／＋、最大99）、削除、小計（行ごと）、合計（税込）、送料はご購入手続きの際に計算される旨の注記。
- カートが空の場合は、その旨と作品一覧へのリンクを表示します。
- 「ご購入手続きへ」ボタンは、決済代行会社の決定後に接続します（[[#6.2 決済代行会社の選定と決済の接続|6.2]] 参照）。

### 2.9 ジャーナル

- 読みものとお知らせを新しい順にまとめて表示し、カテゴリのタブで絞り込めます（お知らせのカテゴリは「お知らせ」）。絞り込みはページのアドレスに保存されます。
- 各記事は `content/journal/` 内の1つのテキストファイルで、それぞれ専用のページになります。
- 記事の形式：冒頭に短い見出し情報（タイトル、英語タイトル（任意）、日付、カテゴリ、紹介文、英語の紹介文（任意））、続いて本文。`## ` で始まる行が小見出しになります。
- 同じファイル名に `.en` を付けたファイルを置くと、英語の本文になります（任意）。
- ファイル名がページのアドレスになります（例：`2026-11-12-gyokko-shunpei.md` → `journal/2026-11-12-gyokko-shunpei.html`）。ファイル名には英数字、`-`、`_` を使います。
- タイトル・日付・カテゴリがない、日付が読み取れない、またはファイル名に使えない文字がある場合は公開が止まり、エラーにファイル名が表示されます。
- トップページには最新3件が表示されます。

### 2.10 凪青磁について・お問い合わせ・規約ページ

- **凪青磁について**（`content/pages/about.md`、英語は `about.en.md`）：冒頭の文章の後、`## ` の見出しごとに番号付きの節が続き、各節に写真の枠が左右交互に配置されます。
- **お問い合わせ**：設定シートのメールアドレス、電話番号、受付時間、所在地、Instagram、YouTube を一覧表示します。メールアドレスと電話番号はタップでメール作成・発信ができるリンクに、URL はリンクになります。空欄の項目は表示されません。
- **配送・返品、特定商取引法に基づく表記、プライバシーポリシー**：`content/pages/` 内のテキストファイル（`shipping.md`、`legal.md`、`privacy.md`）。それぞれ任意で `.en.md` の英語版を置けます。

### 2.11 会員機能

**会員登録**（`register.html`）
- メールアドレス、パスワード（8文字以上・確認のため2回入力）、氏名、住所、電話番号、プライバシーポリシーへの同意。
- 日本の住所の場合は、フリガナ（セイ・メイ）の欄が表示されます。
- **日本の住所**：郵便番号を最初に入力し、入力すると都道府県・市区町村・町名が自動で入ります。都道府県は47都道府県から選択します。
- **海外の住所**：国を選ぶと海外の住所の順序（住所1・2、市町村、州・地域、郵便番号）に切り替わり、フリガナの欄は非表示になります。電話番号は国際形式でも入力できます。
- 送信前にすべての項目を確認し、選択中の言語でメッセージを表示します。最初に修正が必要な欄へカーソルが移動します。
- 登録が完了すると、アカウントの作成、登録情報の保存、選択中の言語での確認メールの送信が行われます。

**ログイン**（`login.html`）
- メールアドレスとパスワード。ログイン後は、マイページ（またはログイン前に開いていたページ）へ移動します。
- 「パスワードをお忘れの方」から、パスワード再設定用のメールを送信できます。登録の有無にかかわらず同じメッセージを表示するため、誰が会員かを調べることはできません。
- ログイン中にログインページを開くと、マイページへ移動します。

**マイページ**（`account.html`、ヘッダーのアカウントアイコン）
- ログインしていない場合：ログインページへ移動します。
- メールアドレスが未確認の場合：確認メールのリンクを開くよう案内し、確認状況の再確認ボタンと、確認メールの再送ボタンを表示します。
- 確認済みの場合：会員登録と同じ形式で登録情報を表示し、編集・保存ができます。
- **メールアドレスの変更**：新しいメールアドレスと現在のパスワードを入力します。新しいメールアドレス宛に確認メールが送られ、そのリンクを開くと変更が完了します。完了後は新しいメールアドレスでログインします。
- **パスワードの変更**：現在のパスワードと、新しいパスワード（2回）を入力します。
- ログアウト。
- 登録情報がない場合（登録が途中で中断された場合など）は入力を案内します。読み込みに失敗した場合は、空の入力欄ではなくエラーを表示します。

**データ**
- メールアドレスとパスワードは Firebase Authentication が管理します。パスワードは復元できない形でのみ保存され、誰も読むことはできません。
- 氏名、フリガナ、住所、電話番号はデータベース（Cloud Firestore）に、会員ごとに1件、会員のアカウント ID を名前として保存されます。住所は国を問わず同じ項目で保存します（国、郵便番号、都道府県・州、市区町村、住所1、住所2）。

会員の情報（`members` コレクション、1件 = 1会員）の項目は次のとおりです。セキュリティルールは、この13項目ちょうどであること、および各項目の条件を確認します。

| 項目 | 内容 | 条件 |
|---|---|---|
| `familyName` | 姓 | 1〜50文字 |
| `givenName` | 名 | 1〜50文字 |
| `familyKana` | セイ（フリガナ） | 0〜50文字（日本以外の住所では空） |
| `givenKana` | メイ（フリガナ） | 0〜50文字（日本以外の住所では空） |
| `country` | 国 | 英大文字2文字の国コード（例：`JP`） |
| `postalCode` | 郵便番号 | 0〜20文字。日本は `123-4567` の形式 |
| `region` | 都道府県・州・地域 | 0〜100文字。日本は必須 |
| `city` | 市区町村 | 1〜100文字 |
| `line1` | 町名・番地／住所1 | 1〜200文字 |
| `line2` | 建物名・部屋番号／住所2 | 0〜200文字 |
| `phone` | 電話番号 | 数字・`+`・`(`・`)`・`-`・空白のみ、6〜24文字 |
| `createdAt` | 登録日時 | 登録時にサーバーが設定。以後変更不可 |
| `updatedAt` | 更新日時 | 保存のたびにサーバーが設定 |

**セキュリティルール**（`firestore.rules`）
- 会員が読み書きできるのは、本人の情報のみです。
- 会員登録時の情報の保存は、メールアドレスの確認前でも可能です。登録情報の閲覧・変更には、メールアドレスの確認が必要です。
- すべての項目の型と長さを確認し、余分な項目や不足する項目は受け付けません。日本の住所は、郵便番号が 123-4567 の形式であること、都道府県があることが必要です。
- データベースのその他の部分は、すべてアクセスできません。
- これらのルールは22件の自動テストで確認しています（[[#8.4 データベースのルールのテスト|8.4]] 参照）。

**不正ログイン対策**
- カード決済の申請における不正ログイン対策との関係は、[[#5. カード決済申請における不正ログイン対策|第5章]]をご覧ください。

**Firebase を使わない場合**
- Firebase の設定を外すと（`src/assets/js/firebase-config.js` で `firebaseConfig = null`）、会員関連のページは「現在準備中」と表示し、サイトのその他の部分は通常どおり動作します。

### 2.12 公開の仕組み

- `main` ブランチへの変更はすべて、GitHub Actions（`.github/workflows/deploy.yml`）によって自動でビルド・公開されます。所要時間は1〜2分程度です。
- ビルドに失敗した場合は何も公開されず、公開中のサイトはそのまま残ります。原因は、リポジトリの Actions タブで、失敗した実行の「Build」の項目に表示されます。
- サイトは `cliffy2000.github.io/ns-web/` でも独自ドメインの直下でも動作し、ビルド時にアドレスが自動で調整されます。

---

## 3. 商品と写真の追加方法

### 3.1 写真

商品ごとに、`content/images/` 内に商品コードと同じ名前のフォルダが1つあります。フォルダ内の写真はすべてその商品のもので、ファイル名の順に並び、最初の1枚がメイン写真になります。

```
content/images/
  W1-01/
    W1-01-1.jpg   ← メイン写真
    W1-01-2.jpg
  K-18/
    ...
```

GitHub のウェブサイトから写真を追加する手順：

1. リポジトリを開き、`content/images/` に移動します。
2. **Add file → Upload files** を選びます。
3. 商品コードの名前のフォルダをドラッグします（既存のフォルダに追加する場合は、先にそのフォルダを開いて写真をドラッグします）。
4. **Commit changes** を押します。

サイトは自動でビルド・公開されます。カメラやスマートフォンで撮影したままの写真（大きい・横向き・名前がない写真）も、2.5 の処理によってそのまま使えます。

対応形式：JPG、PNG、WebP、AVIF、TIFF。iPhone の HEIC 形式には対応しておらず、公開が止まってファイル名が表示されます（iPhone は通常、共有やアップロードの際に JPG に変換します）。

GitHub のウェブサイトでの上限：1回のアップロードで100ファイルまで、1ファイル25MBまで。

リポジトリの容量：GitHub はアップロードされたすべてのファイルを履歴として保持します。商品を少しずつ追加する分には長く問題ありませんが、大きな写真を数百枚単位で一度に追加する場合は、写真を GitHub の外に保存する形（2.5 の画像配信サービスの設定）が適しています。

### 3.2 商品

1. リポジトリから `content/products.csv` をダウンロードし、Excel で開きます。
2. 行を追加・編集します（各列は 2.6 参照）。商品コードは写真フォルダの名前と一致させます。
3. CSV 形式で保存します（「CSV UTF-8」または Excel 標準の日本語 CSV）。
4. GitHub のウェブサイトで `content/` に戻し（**Add file → Upload files** で既存のファイルを置き換え）、**Commit changes** を押します。

公開が止まった場合は、Actions タブに修正が必要なシートの行が表示されます。修正されるまで、公開中のサイトには影響しません。

### 3.3 ジャーナルとページ

ジャーナルの記事とページの本文も同じ方法で編集できます。GitHub のウェブサイトでファイルを開き、鉛筆のアイコンを押して編集し、**Commit changes** を押します。新しい記事は `content/journal/` に新しいファイルとして追加します（既存の記事をコピーして始めるのが簡単です）。

---

## 4. ショップのアカウントへ移管するもの

現在、サイトは開発者のアカウント上で動いています。以下はショップのアカウントへ移管するものです。

### 4.1 GitHub リポジトリ（コード・写真・公開）

- 現在：`Cliffy2000/ns-web`
- **移管**：リポジトリの Settings → General → Danger Zone → Transfer ownership から、ショップの GitHub アカウントへ移管します。履歴、ファイル、公開の仕組みはそのまま移ります。
- 移管後、Settings → Pages の Source が **GitHub Actions** になっていることを確認します。仮のアドレスは `<新しい所有者>.github.io/ns-web/` に変わります。独自ドメインを設定済みの場合は、そのまま引き継がれます。
- 無料の GitHub アカウントで GitHub Pages を使う場合、リポジトリは公開設定である必要があります。

### 4.2 Firebase プロジェクト（会員アカウントとデータベース）

- 現在：`nagiseiji-temp`
- プロジェクト名は会員の目に触れます。確認メールや再設定メールの送信元は `noreply@nagiseiji-temp.firebaseapp.com`、メール内のリンク先は `nagiseiji-temp.firebaseapp.com` です。
- **方法A：このプロジェクトを引き継ぐ**：Firebase コンソール → プロジェクトの設定 → ユーザーと権限 で、ショップの Google アカウントをオーナーとして追加し、開発者を削除します。会員とデータはそのまま残ります。
- **方法B：ショップのアカウントで新しいプロジェクトを作る**（名前を変えたい場合。会員登録が始まる前が最も簡単です）：
	1. プロジェクトを作成し、ウェブアプリを追加して、表示される `firebaseConfig` を `src/assets/js/firebase-config.js` に貼り付けます。
	2. Authentication → ログイン方法 → **メール / パスワード** を有効にします（パスワード不要のメールリンクは無効のまま）。
	3. Authentication → 設定 → 承認済みドメイン に、サイトのアドレス（github.io のアドレスと aonagi-inc.com）を追加します。
	4. Firestore Database → データベースを作成 → ロケーションは **asia-northeast1（東京）**（後から変更不可）、本番環境モード。
	5. Firestore → ルール に `firestore.rules` の内容を貼り付け、公開します。
	旧プロジェクトで登録された会員は、新しいプロジェクトには移りません。
- 開発中に作成したテスト用アカウントは、Authentication → ユーザー と Firestore → members から削除できます。

### 4.3 API キーの制限（Google Cloud コンソール）

`firebase-config.js` 内の Firebase の API キーは、仕組み上公開されるものです。アクセスはセキュリティルールで管理しています。制限を設定すると、キーをショップのサイトからのみ使えるようにできます。

- Google Cloud コンソール → API とサービス → 認証情報 →「Browser key (auto created by Firebase)」
- ウェブサイトの制限：github.io のアドレス、`aonagi-inc.com/*`、`localhost:8080/*`（手元での作業用）
- API の制限：**Identity Toolkit API**、**Token Service API**、**Cloud Firestore API**（3つすべてが必要です）

GitHub が表示するこのキーに関する secret scanning の警告は、「Won't fix」（仕組み上公開されるため）として閉じることができます。

### 4.4 既にショップのもの

- ドメイン aonagi-inc.com（Xserver ドメイン）

### 4.5 アカウント不要のもの

- フォント（Google Fonts）と郵便番号検索（zipcloud）は、アカウントなしで利用しています。

---

## 5. カード決済申請における不正ログイン対策

カード決済の申請（セキュリティ対策実施状況のご申告）では、会員登録時・ログイン時・属性情報の変更時における、7つの不正ログイン対策の実施状況が問われます。会員登録をしないゲスト購入についても対策が必要とされています。

| | 対策 | 状況 |
|---|---|---|
| ① | 不審なIPアドレスからのアクセス制限 | 対応可能（5.3） |
| ② | 二要素認証等による本人確認 | 有料プランで対応可能（5.3） |
| ③ | 会員登録時の個人情報確認 | **実施済み**（5.1） |
| ④ | ログイン試行回数の制限強化 | **実施済み**（5.1） |
| ⑤ | ログイン時のメールやSMS通知、スロットリング | スロットリングは**実施済み**（5.1）、通知は有料プランで対応可能（5.3） |
| ⑥ | 属性・行動分析 | 決済代行会社による（5.2）、またはその他の有料サービス（5.3） |
| ⑦ | デバイスフィンガープリント | 決済代行会社による（5.2）、またはその他の有料サービス（5.3） |

### 5.1 実施済み

- **③ 会員登録時の個人情報確認**：会員登録には、氏名・住所・電話番号・メールアドレスが必要です。メールアドレスは、送信されたリンクを開くことで確認され、確認が済むまで登録情報の閲覧・変更はできません（画面上だけでなく、データベースのルールで制限しています）。
- **④ ログイン試行回数の制限強化**：Firebase Authentication が、ログインの失敗が続いた場合に自社のサーバー上で制限をかけ、一定時間ログインを受け付けません。ブラウザ側から回避することはできません。
- **⑤ スロットリング**：同じ Firebase の制限により、続けて行われるログインの試行が抑えられます。
- **属性情報の変更時**：メールアドレスやパスワードの変更には、現在のパスワードが必要です。新しいメールアドレスは、そのアドレス宛に送られたリンクで確認されるまで有効になりません。
- **会員かどうかの秘匿**：パスワード再設定のフォームは、登録の有無にかかわらず同じ回答を返すため、誰が会員かを調べるために使うことはできません。

### 5.2 決済代行会社の導入により対応されるもの

決済代行会社の決済ページ（リンク型など）を使う場合（[[#6.2 決済代行会社の選定と決済の接続|6.2]]）、次の点は決済代行会社によって対応されます。

- カード番号は決済代行会社のページでのみ入力され、サイトを経由しません。
- EMV 3-D セキュア（決済時のカード会社による本人認証）。
- 決済代行会社によっては、購入の傾向や端末の情報にもとづく不正検知が含まれます。含まれる場合は **⑥ 属性・行動分析** と **⑦ デバイスフィンガープリント** に関係し、ゲスト購入も対象となります。含まれるかどうか、また申請上それが認められるかどうかは、各決済代行会社の案内によります。

### 5.3 サービス・プランの追加で対応可能なもの

- **① 不審なIPアドレスからのアクセス制限**
	- *サイトのページについて*：ドメインの DNS を Cloudflare（無料プラン）に移すと、IP アドレスや国単位の遮断、自動的なボット対策が利用できます。サイトのページへのアクセスが対象です。
	- *ログインそのものについて*：ログインはブラウザから Firebase へ直接行われるため、Cloudflare の対象外です。IP アドレスによるログインの遮断には、Firebase の上位の認証機能（Identity Platform）と、ログインのたびに確認を行う小さなサーバー機能を使います。Firebase の従量課金プラン（請求先アカウント）が必要です。
- **② 二要素認証等による本人確認**：Identity Platform により、SMS で届くコード、または認証アプリのコードによる二要素認証が使えます。従量課金プランが必要で、SMS は1通ごとに料金がかかります。サイト側では、ログイン時の追加の手順と、マイページでの設定を加えます。
- **⑤ ログイン時のメールやSMS通知**：ログインのたびに会員へメールを送るには、サーバー機能（従量課金プラン）とメール送信サービスが必要です。
- **⑥ 属性・行動分析／⑦ デバイスフィンガープリント**：決済代行会社のサービスに含まれない場合は、専用の不正検知サービス（有料）で対応でき、通常は決済の段階で導入します。

---

## 6. 今後の対応事項

### 6.1 独自ドメイン aonagi-inc.com の接続

手順の順番が重要です。DNS レコードを設定する前に GitHub でドメインを設定すると、DNS が有効になるまでサイトにアクセスできなくなります。

1. **Xserver ドメイン** → ドメインの DNS レコード設定。ドメイン直下と `www` の既存の A レコードを削除し、次を追加します。
	- **A** レコード4件（ホスト名は空欄）：`185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`
	- **CNAME** レコード1件：ホスト名 `www`、内容 `<GitHub の所有者>.github.io`
2. レコードが有効になるまで待ちます（通常1時間以内）。
3. **GitHub** → リポジトリの Settings → Pages → Custom domain に `aonagi-inc.com` を入力して Save。証明書の発行後（最大1日程度）、**Enforce HTTPS** にチェックを入れます。
4. **Actions** タブ → Deploy → **Run workflow** で、ドメイン直下用にサイトを再ビルドします。
5. **Firebase** → Authentication → 設定 → 承認済みドメイン に `aonagi-inc.com` を追加します。
6. API キーを制限している場合（4.3）は、そちらにも `aonagi-inc.com/*` を追加します。

任意：GitHub アカウントの Pages の設定でドメインを認証すると（TXT レコード1件の追加）、他の GitHub のサイトがこのドメインを使うことを防げます。

### 6.2 決済代行会社の選定と決済の接続

- カートは、その内容（商品コード、商品名、現在の価格、数量）を1つの関数 `src/assets/js/checkout.js` に渡します。決済代行会社の接続はこの1つのファイルで行い、サイトのその他の部分は決済代行会社に依存しません。
- 決済代行会社の決済ページを使う場合、カード番号は決済代行会社のページで入力され、サイトを経由しません。EMV 3-D セキュアも決済代行会社が対応します。
- 決済代行会社によっては、小さなサーバー機能が必要な場合があります（署名付きのリクエストが必要な場合など）。必要かどうかは、各社の技術資料に記載されています。

### 6.3 サイトアイコン

- 現在、ブラウザのタブには空白のアイコンが表示されています。アイコン（例：ロゴと同じ書体の「凪」）を `src/favicon.ico` などとして追加し、`src/_includes/layouts/base.njk` で読み込みます。

### 6.4 任意：Firebase のメール文面

- Firebase コンソール → Authentication → テンプレート で、確認メール・パスワード再設定メール・メールアドレス変更メールの送信者名と文面を変更できます。

---

## 7. ご用意いただくコンテンツ

サイト内の仮の内容には、近くのコメントに `@@PLACEHOLDER@@` という目印が付いています。リポジトリ内をこの目印で検索すると、すべてを一覧できます。

**商品**
- `content/products.csv` の実際の商品と価格（現在の59行は「サンプル作品」、価格はすべて10,000円の仮のデータです）。
- 商品コードごとのフォルダに整理した写真（3.1）。

**設定**（`content/settings.csv`）
- 納期とお手入れの既定の文言。
- メールアドレス、電話番号、受付時間、所在地、Instagram と YouTube のアドレス。

**ご確認いただく文章**（下書き済み。下書きである旨を記載）
- トップページのキャッチコピーと紹介文、「凪青磁について」の紹介（`src/assets/js/i18n.js` の `home.*`）。
- 凪青磁について（`content/pages/about.md`、英語は `about.en.md`）。
- 玉壺春瓶についてのジャーナル記事（`content/journal/2026-11-12-gyokko-shunpei.md`、英語は `.en.md`）。

**ご用意いただく文章**
- 配送・返品、特定商取引法に基づく表記、プライバシーポリシー（`content/pages/`）。
- ジャーナルの読みものとお知らせ（`content/journal/` 内の5件のサンプル記事を置き換え）。
- お問い合わせページの案内文（`i18n.js` の `contact.intro`）。
- お知らせバーの文言（`announcement`）とフッターの文言（`footer.text`）。

**写真**
- 凪青磁について：横長の写真1枚と、各節の写真（現在は単色の枠）。
- ジャーナル：記事の写真（現在は単色の枠）。

---

## 8. 技術概要

### 8.1 構成

```
content/                 ショップのコンテンツ
  images/<code>/         商品写真（商品コードごとのフォルダ）
  products.csv           商品シート
  settings.csv           サイト全体の設定
  journal/               ジャーナル記事（Markdown）
  pages/                 「凪青磁について」と規約ページ（Markdown）
src/                     サイトのテンプレート（Eleventy、Nunjucks）
  _includes/             レイアウト、ヘッダー、フッター、共通部品
  assets/css/            スタイル（ページの種類ごとと共通のファイル）
  assets/js/             ブラウザ側のコード（ES モジュール、フレームワークなし）
    pages/               ページごとのスクリプト
    i18n.js              固定の文言（日本語・英語）
    firebase-config.js   Firebase プロジェクトの設定
    checkout.js          決済代行会社との接続（未設定）
    image-host.js        写真の配信元
scripts/                 ビルドの各工程：写真、商品シート、ジャーナル、ページ、バージョン識別子
tests/                   データベースのセキュリティルールのテスト
firestore.rules          データベースのセキュリティルール（Firebase コンソールで公開）
firebase.json            ローカルのエミュレーターの設定
.github/workflows/       自動ビルドと公開
```

### 8.2 ビルドの流れ

1. `content/images/` の写真を処理します（2.5）。処理済みの写真は再利用されます。
2. 商品シートと設定シートを読み込んで確認し、写真と合わせて、サイトが読み込む商品一覧を作ります。
3. ジャーナル記事とページを Markdown から読み込みます。
4. Eleventy がすべてのページを `_site/` に生成します。サブフォルダで公開する場合はリンクに接頭辞を付け、スタイルとスクリプトにはバージョン識別子を付けます。
5. GitHub Actions が `_site/` を GitHub Pages に公開します。

商品ページ、作品一覧、カート、会員関連のページは、ブラウザが商品一覧などから内容を表示します。その他のページは完成した HTML です。

### 8.3 ローカルでの作業

Node.js 20 以上が必要です。

```
npm install
npm run dev        # http://localhost:8080 でプレビュー。変更のたびに再ビルド
npm run build      # _site/ に1回ビルド
```

### 8.4 データベースのルールのテスト

Java が必要です。Firebase のローカルのエミュレーターを使うため、実際のプロジェクトには影響しません。

```
npm run test:rules   # 22件のルールのテストを実行
npm run emulators    # ローカルのログインとデータベースのエミュレーターを起動
```

Firebase の `projectId` を `demo-` で始まるものにすると、サイトは Google のサーバーではなくローカルのエミュレーターを使います（ローカルでのテスト専用）。

### 8.5 コード外の設定

以下はリポジトリではなく、各サービスの管理画面で設定されています。変更すると、コードを変えなくてもサイトに影響します。

| 設定 | 場所 | 変更した場合 |
|---|---|---|
| Pages の Source = GitHub Actions | GitHub → Settings → Pages | 「Deploy from a branch」にすると、ビルド後のサイトではなく元のファイルが公開されます |
| 独自ドメイン | GitHub → Settings → Pages | DNS レコードより先に設定すると、サイトにアクセスできなくなります |
| メール / パスワードのログイン | Firebase → Authentication | 無効にすると、会員登録とログインが使えなくなります |
| 承認済みドメイン | Firebase → Authentication → 設定 | サイトのアドレスがないと、そのアドレスでログインできません |
| セキュリティルール | Firebase → Firestore → ルール | 緩めると、会員の氏名・住所・電話番号が他者から読めるようになります。誤って厳しくすると、会員登録やマイページが動作しなくなります。リポジトリのファイルと公開中のルールは常に一致させます |
| データベースのロケーション（東京） | Firebase → Firestore | 作成後は変更できません |
| API キーの制限 | Google Cloud → 認証情報 | API が1つでも欠けると、明確なエラーが出ないままログインやマイページが動作しなくなります |

<div style="page-break-after: always;"></div>

# Nagi Seiji Website — Handover (English)

This document describes the Nagi Seiji (凪青磁) website as delivered: what it contains, how it works, how products and photos are added, which accounts it depends on, and what is still to be decided or supplied.

- Live site (until the domain is connected): https://cliffy2000.github.io/ns-web/
- Source code: https://github.com/Cliffy2000/ns-web
- Intended domain: aonagi-inc.com

---

## Contents

1. [[#1. What was delivered|What was delivered]]
2. [[#2. Features in detail|Features in detail]]
	- [[#2.1 Site-wide|2.1 Site-wide]] · [[#2.2 Home|2.2 Home]] · [[#2.3 Works and search|2.3 Works and search]] · [[#2.4 Product page|2.4 Product page]] · [[#2.5 Photos|2.5 Photos]] · [[#2.6 Product sheet (content/products.csv)|2.6 Product sheet]] · [[#2.7 Settings sheet (content/settings.csv)|2.7 Settings sheet]] · [[#2.8 Cart|2.8 Cart]] · [[#2.9 Journal|2.9 Journal]] · [[#2.10 About, Contact and the policy pages|2.10 About, Contact and the policy pages]] · [[#2.11 Members|2.11 Members]] · [[#2.12 Publishing|2.12 Publishing]]
3. [[#3. Adding products and photos|Adding products and photos]]
4. [[#4. Accounts and projects to move to the shop's own accounts|Accounts and projects to move to the shop's own accounts]]
5. [[#5. Login protection for the card payment application (不正ログイン対策)|Login protection for the card payment application (不正ログイン対策)]]
6. [[#6. Open actions|Open actions]]
7. [[#7. Content to supply|Content to supply]]
8. [[#8. Technical overview|Technical overview]]

---

## 1. What was delivered

**Pages**

- Home, Works (all products, search, collections), Product, Cart
- About, Journal (articles and news), Journal entries, Contact
- Shipping & Returns, Legal Notice (特定商取引法に基づく表記), Privacy Policy (layouts only; text to be supplied)
- Member registration, Login, My account
- 404 (page not found)

**Systems**

- Product catalogue driven by one spreadsheet (`content/products.csv`) and one folder of photos per product
- Automatic photo processing and publishing on every change (GitHub Actions → GitHub Pages)
- Japanese / English throughout
- Member accounts (Firebase): registration with email confirmation, login, account details, email and password changes
- Database security rules, with automated tests

Anything not listed in this section is outside the scope of this engagement. Changes after delivery are a separate arrangement.

---

## 2. Features in detail

### 2.1 Site-wide

**Header**
- Text logo 凪青磁 / NAGI SEIJI (Shippori Mincho and Cormorant Garamond), linking to the home page.
- Language switch (JA / EN) on the left; account and cart icons on the right.
- The cart icon shows the number of items in the cart. The count updates immediately, including when the cart changes in another browser tab.
- Menu: Home, Works, About, Journal, Contact.

**Announcement bar**
- A bar above the header for short notices. Visitors can close it; it stays closed for the rest of their visit and returns on their next visit.
- Text: `src/assets/js/i18n.js`, key `announcement`.

**Phone layout**
- Every page adapts to phone screens. On phones, the menu becomes a single menu button that opens a full-screen list, with the language switch inside it. It closes with the × button, the Escape key, or by choosing a page; the page behind does not scroll while it is open.
- Long product names: cards show at most two lines and end with "…" (the full name appears on hover and on the product page). Product titles over 24 characters use a smaller size, with lines balanced to similar lengths.

**Footer**
- Logo, contact line (email, Instagram, YouTube — from the settings sheet; blank ones are left out), links to Shipping & Returns, Legal Notice and Privacy Policy, and a copyright line.

**Japanese and English**
- Every fixed piece of text (menus, buttons, labels, messages, page titles) exists in both languages, in one file: `src/assets/js/i18n.js`.
- The visitor's choice is remembered across pages and visits. Japanese is the default.
- The switch is instant, with no reload and no flash of the other language.
- Product names and descriptions, journal entries and the About page each have optional English versions. Where English is missing, the Japanese is shown.
- Country names in the registration form come from the browser in the current language, so no translated country list is maintained.

**Typography**
- Body text: Jost, with Zen Kaku Gothic New for Japanese characters. Headings: Cormorant Garamond, with Shippori Mincho for Japanese.
- In Japanese text, Latin letters and digits mixed into a line (e.g. 作品 K-03) use the Japanese font, so they match the size of the kana.
- Japanese text breaks between natural phrases rather than mid-word (Chrome and Edge; other browsers break as usual).

**Page not found**
- Any address on the site that does not exist shows a page in the site's style, with links to the home page and all works.

**Fast updates**
- Stylesheets and scripts carry a fingerprint of their contents, so visitors receive changes on their next page load; unchanged files stay cached. The product list is re-checked with the server on every visit.

### 2.2 Home

- A main photo across the top, filling its frame. Which photo is set in the settings sheet (`トップ画像`, e.g. `K-18-4`).
- A tagline and short introduction.
- Featured works: the first six products in the product sheet. Reordering rows in the sheet changes which appear.
- The three newest journal entries.
- A short introduction to Nagi Seiji, linking to the About page.

### 2.3 Works and search

- All products as cards: photo, optional type label (区分), name and price.
- **Search** filters as you type. It matches product names (both languages), product code, collection, type, maker and material. Full-width and half-width characters match each other (Ｗ１ finds W1), as do upper and lower case. With several words, a product must match all of them. The search is kept in the page address, so a reload or the back button keeps it.
- **Collections**: `works.html?collection=<name>` shows only that collection's products, with the whole-set item (区分 = セット) first. Search works within a collection.
- A message is shown when nothing matches.

### 2.4 Product page

- **Gallery**: main photo, previous/next arrows (wrapping around), position dots, and a strip of thumbnails (five visible, scrolling to follow the current photo). Products with one photo show no navigation; products with no photos show an outlined placeholder.
- **Enlarged view**: shows the photo at its true shape on a dark background; closes with ×, a click outside, or Escape.
- Collection name (linking to the collection) and type above the title.
- Name, price (tax included), and Add to Cart. Adding shows a brief confirmation on the button.
- **Details**: maker, size, material, seal (落款), box (箱), lead time (納期), care (お手入れ). Only filled-in details are shown. Lead time and care fall back to shop-wide defaults from the settings sheet when blank.
- Description, with blank lines in the sheet starting new paragraphs and line breaks kept.
- A link to the contact page.
- **Same collection**: other pieces in the collection, with the whole-set item first.
- A message for unknown product codes. Product links look like `product.html?id=W1-01`.

### 2.5 Photos

Every photo in `content/images/` is processed automatically when the site is published:

- Turned upright using the photo's own orientation data.
- All metadata removed, including any GPS location stored by phones.
- Converted to WebP in up to four sizes (480, 960, 1600 and 2400 pixels wide), never enlarged beyond the original. Phones receive smaller files, large screens sharper ones.
- The colour around the photo's edges is sampled.

On the site, each photo sits in a frame of fixed shape and is shown whole, never cropped, so the foot and rim of a piece are never cut off. The rest of the frame is filled with the photo's own edge colour, so photos of any shape line up evenly. The same colour shows while the photo loads. The home page's main photo is the exception: it fills its frame edge to edge.

Photos load only as they come into view. Processed photos are named by their contents, so each is processed once; later builds reuse them.

Photos are served from the site itself. To serve them from an image CDN later, one setting changes: `src/assets/js/image-host.js`.

### 2.6 Product sheet (content/products.csv)

One row per product. Row order is the order on the site.

| Column | Required | Notes |
|---|---|---|
| 商品名 | yes | Product name |
| 価格 | yes | Price in yen, tax included. `12000`, `12,000`, `¥12,000` and `12000円` all work |
| 商品コード | yes | Unique code, letters, digits, `-` and `_` (e.g. `W1-01`). Also the name of the product's photo folder and part of its address |
| コレクション名 | | Products with the same name form a collection |
| 区分 | | Any label. `セット` marks the row that sells a whole collection as one item |
| 作家・制作者 | | Maker |
| サイズ | | Free text, e.g. 径12cm × 高さ8cm |
| 素材 | | Material |
| 落款 | | Seal |
| 箱 | | Box, e.g. 共箱 |
| 説明 | | Description. Blank lines start new paragraphs |
| 納期 | | Lead time; blank uses the shop-wide default |
| お手入れ | | Care; blank uses the shop-wide default |
| 公開 | | Blank shows the product. Any of `非公開`, `非表示`, `いいえ`, `no`, `false`, `0`, `×` or `x` hides it without deleting the row (letters in any case) |
| 商品名（英語） | | English name; blank uses the Japanese |
| 説明（英語） | | English description; blank uses the Japanese |

- The sheet can be edited in Excel and saved either as "CSV UTF-8" or Excel's default Japanese CSV.
- Full-width digits and letters in codes and prices are accepted. Names and descriptions are kept exactly as typed.
- Lines starting with `#` are ignored.
- **Publishing stops** (and the live site stays as it was) if a row has no name, a price that is not a number, a code with spaces or other characters, or a code used twice. The error names the line in the sheet and the product code.
- **Warnings only** (publishing continues): an unknown column, a product with no photo folder (shown with an outlined placeholder), a photo folder with no product, a セット row with no collection name.

### 2.7 Settings sheet (content/settings.csv)

| 項目 | Used for |
|---|---|
| 納期（既定） | Default lead time on product pages |
| お手入れ（既定） | Default care text on product pages |
| メールアドレス | Contact page and footer |
| 電話番号 | Contact page |
| 受付時間 | Contact page |
| 所在地 | Contact page |
| Instagram | Contact page and footer (a web address becomes a link) |
| YouTube | Contact page and footer (a web address becomes a link) |
| トップ画像 | The home page's main photo, by file name (e.g. `K-18-4`) |

### 2.8 Cart

- Kept in the visitor's browser, so it survives reloads and return visits.
- Only product codes and quantities are stored. Names and prices always come from the current product sheet, so a changed price never goes stale, and products that are removed or hidden drop out of the cart.
- Cart page: photo, name, price, quantity (− / +, up to 99), remove, line total, subtotal (tax included) and a note that shipping is calculated at checkout.
- An empty cart shows a message and a link to the works.
- The Checkout button connects to a payment provider once one is chosen (see 6.2).

### 2.9 Journal

- Articles and news together, newest first, with category tabs to filter (news uses the category お知らせ). Category links keep the filter in the page address.
- Each entry is one text file in `content/journal/` and gets its own page.
- Entry format: a short header (title, optional English title, date, category, short introduction, optional English introduction) followed by the text. `## ` starts a heading.
- An optional second file with the same name plus `.en` holds the English text.
- The file name becomes the page address, e.g. `2026-11-12-gyokko-shunpei.md` → `journal/2026-11-12-gyokko-shunpei.html`. File names use letters, digits, `-` and `_`.
- Publishing stops if an entry has no title, date or category, an unreadable date, or an unusable file name; the error names the file.
- The home page shows the three newest entries.

### 2.10 About, Contact and the policy pages

- **About** (`content/pages/about.md`, English in `about.en.md`): an opening paragraph, then one numbered section per `## ` heading, each with a photo slot, alternating left and right.
- **Contact**: lists email, phone, hours, address, Instagram and YouTube from the settings sheet. Email and phone become tap-to-email and tap-to-call links; web addresses become links; blank entries are left out.
- **Shipping & Returns, Legal Notice, Privacy Policy**: one text file each in `content/pages/` (`shipping.md`, `legal.md`, `privacy.md`), with optional `.en.md` English versions.

### 2.11 Members

**Registration** (`register.html`)
- Email, password (8 characters or more, entered twice), name, address, phone, and agreement to the Privacy Policy.
- Furigana (セイ・メイ) fields appear for Japanese addresses.
- **Japanese addresses**: postal code first; entering it fills in the prefecture, city and town automatically. Prefecture is a list of all 47.
- **Other countries**: the form switches to the international order (address lines, city, state/region, postal code), and furigana is hidden. Phone numbers in international format are accepted.
- Every field is checked before sending, with messages in the current language; the cursor moves to the first problem.
- On success, the account is created, the details are saved, and a confirmation email is sent in the current language.

**Login** (`login.html`)
- Email and password. After logging in, the member goes to their account page (or back to the page that sent them to login).
- "Forgot your password?" sends Firebase's password-reset email. The same message is shown whether or not the address has an account, so the form cannot be used to find out who is a member.
- Visiting the login page while logged in goes straight to the account page.

**My account** (`account.html`, the account icon)
- Logged out: goes to the login page.
- Email not yet confirmed: asks the member to open the confirmation link, with a button to re-check and a button to resend the email.
- Confirmed: the member's details in the same form as registration, editable and saved.
- **Change email**: new address plus current password. A confirmation is sent to the new address; the change takes effect when that link is opened, after which the member logs in with the new address.
- **Change password**: current password plus the new one twice.
- Log out.
- If details are missing (e.g. registration was interrupted), the page asks for them. If loading fails, an error is shown instead of an empty form.

**Data**
- Email and password are held by Firebase Authentication. Passwords are stored only in hashed form; nobody can read them.
- Name, furigana, address and phone are held in the database (Cloud Firestore), one record per member, named after their account ID. Addresses use the same fields for every country: country, postal code, region, city, address line 1, address line 2.

Each member record (`members` collection, one per member) has exactly these 13 fields; the security rules check the list and each field's limits.

| Field | Holds | Limits |
|---|---|---|
| `familyName` | Family name | 1–50 characters |
| `givenName` | Given name | 1–50 characters |
| `familyKana` | Family name furigana | 0–50 characters (empty outside Japan) |
| `givenKana` | Given name furigana | 0–50 characters (empty outside Japan) |
| `country` | Country | Two-letter upper-case country code (e.g. `JP`) |
| `postalCode` | Postal code | 0–20 characters; Japan: `123-4567` |
| `region` | Prefecture / state / region | 0–100 characters; required for Japan |
| `city` | City | 1–100 characters |
| `line1` | Street and number / address line 1 | 1–200 characters |
| `line2` | Building and room / address line 2 | 0–200 characters |
| `phone` | Phone | 6–24 characters: digits, `+`, `(`, `)`, `-` and spaces |
| `createdAt` | Registered | Set by the server at registration; cannot change |
| `updatedAt` | Last saved | Set by the server on every save |

**Security rules** (`firestore.rules`)
- A member can only ever read or change their own record.
- Saving details at registration is allowed before the email is confirmed; reading and changing them requires a confirmed email.
- Every field's type and length is checked; extra or missing fields are refused; Japanese addresses must have a postal code in the form 123-4567 and a prefecture.
- Everything else in the database is closed.
- 22 automated tests cover these rules (see 8.4).

**Login protection**
- How these features relate to the card payment application's login-protection measures: see section 5.

**Without Firebase**
- If the Firebase settings are removed (`firebaseConfig = null` in `src/assets/js/firebase-config.js`), the member pages show "not available yet" and the rest of the site works as normal.

### 2.12 Publishing

- Every change pushed to the `main` branch is built and published automatically by GitHub Actions (`.github/workflows/deploy.yml`), in about one to two minutes.
- If the build fails, nothing is published and the live site stays as it was. The reason is shown in the failed run's "Build" step under the repository's Actions tab.
- The site works both at `cliffy2000.github.io/ns-web/` and at the root of its own domain; the build adjusts addresses automatically.

---

## 3. Adding products and photos

### 3.1 Photos

Each product has one folder in `content/images/`, named exactly after its product code. All photos in that folder belong to the product, in file-name order; the first is the main photo.

```
content/images/
  W1-01/
    W1-01-1.jpg   ← main photo
    W1-01-2.jpg
  K-18/
    ...
```

To add photos on the GitHub website:

1. Open the repository and go to `content/images/`.
2. Choose **Add file → Upload files**.
3. Drag in a folder named after the product code (or open the existing folder first and drag in the photos).
4. Click **Commit changes**.

The site is rebuilt and published automatically. Photos can be uploaded as they come from a camera or phone: large, sideways or unnamed photos are handled by the processing in 2.5.

Accepted formats: JPG, PNG, WebP, AVIF, TIFF. iPhone HEIC photos are not accepted; publishing stops with a message naming the file. (iPhones usually convert to JPG when sharing or uploading.)

Limits of the GitHub website: up to 100 files and 25 MB per file in one upload.

Repository size: GitHub keeps every file ever uploaded. Adding products gradually is fine for years; adding hundreds of large photos at once would call for storing photos outside GitHub (the image CDN setting in 2.5).

### 3.2 Products

1. Download `content/products.csv` from the repository and open it in Excel.
2. Add or edit rows (columns in 2.6). The product code must match the photo folder's name.
3. Save as CSV ("CSV UTF-8" or Excel's default Japanese CSV).
4. Upload it back to `content/` on the GitHub website (**Add file → Upload files**, replacing the existing file), then **Commit changes**.

If publishing stops, the Actions tab shows which line of the sheet to fix; the live site is unaffected until it is fixed.

### 3.3 Journal entries and pages

Journal entries and page texts are edited the same way: open the file on the GitHub website, click the pencil icon, edit, and **Commit changes**. New journal entries are new files in `content/journal/` (copying an existing entry is the simplest start).

---

## 4. Accounts and projects to move to the shop's own accounts

The site currently runs on the developer's accounts. These parts move to the shop:

### 4.1 GitHub repository (code, photos, publishing)

- Currently `Cliffy2000/ns-web`.
- **Transfer**: repository Settings → General → Danger Zone → Transfer ownership, to the shop's GitHub account. History, files and the publishing workflow move with it.
- After the transfer, check Settings → Pages: Source must be **GitHub Actions**. The temporary address becomes `<new owner>.github.io/ns-web/`; the custom domain, once set, carries over.
- GitHub Pages on a free account requires the repository to be public.

### 4.2 Firebase project (member accounts and database)

- Currently `nagiseiji-temp`.
- The project name appears to members: confirmation and reset emails come from `noreply@nagiseiji-temp.firebaseapp.com` and their links point to `nagiseiji-temp.firebaseapp.com`.
- **Option A — keep the project**: Firebase console → Project settings → Users and permissions → add the shop's Google account as Owner, then remove the developer. Members and data stay as they are.
- **Option B — new project under the shop's account** (preferred if the name matters; simplest before members register):
  1. Create the project; add a Web app; copy its `firebaseConfig` into `src/assets/js/firebase-config.js`.
  2. Authentication → Sign-in method → enable **Email/Password** (not the passwordless email link).
  3. Authentication → Settings → Authorized domains → add the site's addresses (the github.io address and aonagi-inc.com).
  4. Firestore Database → Create database → location **asia-northeast1 (Tokyo)** (permanent), production mode.
  5. Firestore → Rules → paste the contents of `firestore.rules` → Publish.
  Members registered in the old project do not move to the new one.
- Test accounts created during development can be deleted under Authentication → Users and Firestore → members.

### 4.3 API key restriction (Google Cloud console)

The Firebase web API key in `firebase-config.js` is public by design; access is controlled by the security rules. Restricting it limits its use to the shop's site:

- Google Cloud console → APIs & Services → Credentials → "Browser key (auto created by Firebase)".
- Website restrictions: the github.io address, `aonagi-inc.com/*`, and `localhost:8080/*` (for local work).
- API restrictions: **Identity Toolkit API**, **Token Service API**, **Cloud Firestore API** (all three are needed).

GitHub's secret-scanning alert for this key can be closed as "Won't fix" (public by design).

### 4.4 Already the shop's

- The domain aonagi-inc.com (Xserver Domain).

### 4.5 No accounts involved

- Fonts (Google Fonts) and the Japanese postal-code lookup (zipcloud) need no account.

---

## 5. Login protection for the card payment application (不正ログイン対策)

The card payment application (セキュリティ対策実施状況のご申告) asks which of seven login-protection measures the site has, applied at registration, at login and when account details change. It notes that purchases without an account (guest purchases) also need measures.

| | Measure | Status |
|---|---|---|
| ① | 不審なIPアドレスからのアクセス制限 | Achievable (5.3) |
| ② | 二要素認証等による本人確認 | Achievable with a paid plan (5.3) |
| ③ | 会員登録時の個人情報確認 | **In place** (5.1) |
| ④ | ログイン試行回数の制限強化 | **In place** (5.1) |
| ⑤ | ログイン時のメールやSMS通知、スロットリング | Throttling **in place** (5.1); notification achievable with a paid plan (5.3) |
| ⑥ | 属性・行動分析 | Depends on the payment provider (5.2), otherwise a paid service (5.3) |
| ⑦ | デバイスフィンガープリント | Depends on the payment provider (5.2), otherwise a paid service (5.3) |

### 5.1 In place now

- **③ 会員登録時の個人情報確認** — Registration requires name, address, phone and email. The email address is confirmed through an emailed link; until it is, the account's details cannot be read or changed (enforced by the database rules, not just the page).
- **④ ログイン試行回数の制限強化** — Firebase Authentication limits repeated failed logins on its own servers and temporarily blocks further attempts. This cannot be bypassed from the browser.
- **⑤ スロットリング** — The same Firebase limit slows down repeated login attempts.
- **When account details change** — Changing the email address or password requires the current password. A new email address only takes effect once it is confirmed through a link sent to it.
- **Privacy of membership** — The password-reset form gives the same answer whether or not an address is registered, so it cannot be used to find out who is a member.

### 5.2 Comes with the payment provider

Choosing a payment provider with a hosted checkout page (6.2) brings, from the provider:

- Card numbers entered only on the provider's page, never passing through the site.
- EMV 3-D Secure (identity check by the card issuer during payment).
- With some providers, fraud screening of each payment based on purchase behaviour and device information. Where included, this relates to **⑥ 属性・行動分析** and **⑦ デバイスフィンガープリント**, and it also covers guest purchases. Whether a given provider includes it, and whether it is accepted for the application, is stated by the provider.

### 5.3 Achievable with a service or plan

- **① 不審なIPアドレスからのアクセス制限**
  - *For the site's pages:* moving the domain's DNS to Cloudflare (free plan) allows blocking by IP address or country and automatic bot protection. This covers visits to the site's pages.
  - *For login itself:* login requests go directly from the browser to Firebase, so Cloudflare does not see them. Blocking sign-ins by IP address uses Firebase's upgraded authentication (Identity Platform) with a small server function that checks each sign-in. This needs Firebase's pay-as-you-go plan (a billing account).
- **② 二要素認証等による本人確認** — Identity Platform adds two-factor authentication: a code by SMS, or a code from an authenticator app. Needs the pay-as-you-go plan; SMS codes are charged per message. On the site: an extra step at login and a setting on the account page.
- **⑤ ログイン時のメールやSMS通知** — An email to the member on each login needs a server function (pay-as-you-go plan) and an email-sending service.
- **⑥ 属性・行動分析 / ⑦ デバイスフィンガープリント** — If the payment provider does not include them, dedicated fraud-detection services provide them (paid), usually added at checkout.

---

## 6. Open actions

### 6.1 Connect the domain aonagi-inc.com

The order matters: setting the domain on GitHub before the DNS records exist makes the site unreachable until they do.

1. **Xserver Domain** → the domain's DNS record settings (DNSレコード設定). Remove existing A records for the bare domain and `www`, then add:
   - Four **A** records, host name blank: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - One **CNAME** record: host `www`, value `<GitHub owner>.github.io`
2. Wait for the records to take effect (usually under an hour).
3. **GitHub** → repository Settings → Pages → Custom domain: `aonagi-inc.com` → Save. Once the certificate is issued (up to a day), tick **Enforce HTTPS**.
4. **Actions** tab → Deploy → **Run workflow**, so the site is rebuilt for the root of the domain.
5. **Firebase** → Authentication → Settings → Authorized domains → add `aonagi-inc.com`.
6. If the API key is restricted (4.3), add `aonagi-inc.com/*` there too.

Optional: verifying the domain under the GitHub account's Pages settings (one extra TXT record) prevents other GitHub sites from claiming it.

### 6.2 Choose a payment provider and connect checkout

- The cart passes its contents (product code, name, current price, quantity) to one function: `src/assets/js/checkout.js`. Connecting a provider means filling in that one file; nothing else in the site depends on the provider.
- With a provider's hosted checkout page, card numbers are entered on the provider's page and never pass through the site; EMV 3-D Secure is handled by the provider.
- Providers differ in whether this needs a small server function (some require a signed request); the provider's documentation states which.

### 6.3 Site icon

- The browser tab currently shows a blank icon. An icon (e.g. 凪 in the logo's style) is added as `src/favicon.ico` or similar and linked in `src/_includes/layouts/base.njk`.

### 6.4 Optional: Firebase email wording

- Firebase console → Authentication → Templates: the sender name and wording of confirmation, password-reset and email-change emails.

---

## 7. Content to supply

Every placeholder in the site is marked with the tag `@@PLACEHOLDER@@` in a nearby comment, so all of them can be found by searching the repository for that tag.

**Products**
- Real product rows and prices in `content/products.csv` (the current 59 rows are samples named サンプル作品, all ¥10,000).
- Photos sorted into one folder per product code (3.1).

**Settings** (`content/settings.csv`)
- Default lead time and care texts.
- Email, phone, hours, address, Instagram and YouTube addresses.

**Text to confirm** (drafted, marked as drafts)
- Home page tagline and introduction, and the About teaser (`src/assets/js/i18n.js`, keys `home.*`).
- About page (`content/pages/about.md`, English in `about.en.md`).
- Journal article on 玉壺春瓶 (`content/journal/2026-11-12-gyokko-shunpei.md`, English in `.en.md`).

**Text to write**
- Shipping & Returns, Legal Notice (特定商取引法に基づく表記), Privacy Policy (`content/pages/`).
- Journal articles and news (five sample entries to replace in `content/journal/`).
- Contact page introduction (`i18n.js`, key `contact.intro`).
- Announcement bar text (`announcement`) and footer text (`footer.text`).

**Photos**
- About page: one wide photo and one per section (currently solid boxes).
- Journal: entry photos (currently solid boxes).

---

## 8. Technical overview

### 8.1 Structure

```
content/                 Shop content
  images/<code>/         Product photos, one folder per product code
  products.csv           Product sheet
  settings.csv           Shop-wide settings
  journal/               Journal entries (Markdown)
  pages/                 About and policy pages (Markdown)
src/                     Site templates (Eleventy, Nunjucks)
  _includes/             Layout, header, footer, shared pieces
  assets/css/            Styles, one file per page type plus shared ones
  assets/js/             Browser code (ES modules, no framework)
    pages/               One script per page
    i18n.js              All fixed text, Japanese and English
    firebase-config.js   Firebase project settings
    checkout.js          Payment provider connection (to be filled in)
    image-host.js        Where photos are served from
scripts/                 Build steps: photos, product sheet, journal, pages, version tags
tests/                   Database security rule tests
firestore.rules          Database security rules (published in the Firebase console)
firebase.json            Local emulator settings
.github/workflows/       Automatic build and publish
```

### 8.2 How a build works

1. Photos in `content/images/` are processed (2.5); already-processed photos are reused.
2. The product and settings sheets are read and checked, and joined with the photos into the product list the site loads.
3. Journal entries and pages are read from Markdown.
4. Eleventy builds every page into `_site/`, adding the folder prefix to links when the site is served from a subfolder, and version tags to stylesheets and scripts.
5. GitHub Actions publishes `_site/` to GitHub Pages.

Product, works, cart and member pages are filled in by the browser from the product list; all other pages are complete HTML.

### 8.3 Working on the site locally

Requires Node.js 20 or later.

```
npm install
npm run dev        # local preview at http://localhost:8080, rebuilding on every change
npm run build      # one-off build into _site/
```

### 8.4 Testing the database rules

Requires Java. Uses Firebase's local emulator; no real project is touched.

```
npm run test:rules   # runs the 22 rule tests
npm run emulators    # starts local login and database emulators
```

Setting the Firebase `projectId` to one starting with `demo-` makes the site use the local emulators instead of Google's servers (for local testing only).

### 8.5 Settings that live outside the code

These are configured in web consoles, not in the repository. Changing them affects the site without any change to the code.

| Setting | Where | If changed |
|---|---|---|
| Pages source = GitHub Actions | GitHub → Settings → Pages | "Deploy from a branch" would publish the raw source instead of the built site |
| Custom domain | GitHub → Settings → Pages | Set before DNS records exist: site unreachable |
| Email/Password sign-in enabled | Firebase → Authentication | Disabled: registration and login stop working |
| Authorized domains | Firebase → Authentication → Settings | Site's address missing: login fails on that address |
| Security rules | Firebase → Firestore → Rules | Loosened: members' names, addresses and phone numbers become readable by others. Tightened incorrectly: registration or the account page stops working. The file in the repository and the published rules should always match |
| Database location (Tokyo) | Firebase → Firestore | Cannot be changed after creation |
| API key restrictions | Google Cloud → Credentials | A missing API in the list breaks login or the account page without a clear error |
