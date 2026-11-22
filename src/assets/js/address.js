// Address data for member forms: countries, Japanese prefectures, and
// postal-code lookup for Japan.
//
// Every address is stored in the same fields, whatever the country:
//   country     two-letter code, e.g. "JP", "US"
//   postalCode  Japan: "100-0001"; elsewhere free text (may be empty)
//   region      Japan: the prefecture (都道府県); elsewhere state/province
//   city        Japan: 市区町村; elsewhere the city or town
//   line1       Japan: street and number (町名・番地); elsewhere address line 1
//   line2       Japan: building and room (建物名・部屋番号); elsewhere line 2

// Current country codes (ISO 3166-1). Names come from the browser in the
// visitor's language, so no translated list is needed here.
const COUNTRY_CODES = [
  "AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AQ", "AR", "AS", "AT", "AU", "AW", "AX", "AZ", "BA", "BB", "BD", "BE",
  "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR", "BS", "BT", "BV", "BW", "BY", "BZ", "CA", "CC", "CD",
  "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CW", "CX", "CY", "CZ", "DE", "DJ", "DK", "DM",
  "DO", "DZ", "EC", "EE", "EG", "EH", "ER", "ES", "ET", "FI", "FJ", "FK", "FM", "FO", "FR", "GA", "GB", "GD", "GE", "GF",
  "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GS", "GT", "GU", "GW", "GY", "HK", "HM", "HN", "HR", "HT", "HU",
  "ID", "IE", "IL", "IM", "IN", "IO", "IQ", "IR", "IS", "IT", "JE", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN",
  "KP", "KR", "KW", "KY", "KZ", "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME",
  "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA",
  "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ", "OM", "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM",
  "PN", "PR", "PS", "PT", "PW", "PY", "QA", "RE", "RO", "RS", "RU", "RW", "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI",
  "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SY", "SZ", "TC", "TD", "TF", "TG", "TH", "TJ", "TK",
  "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ", "UA", "UG", "UM", "US", "UY", "UZ", "VA", "VC", "VE", "VG", "VI",
  "VN", "VU", "WF", "WS", "XK", "YE", "YT", "ZA", "ZM", "ZW",
];

export function countryOptions(lang) {
  const names = new Intl.DisplayNames([lang], { type: "region" });
  const others = COUNTRY_CODES.filter((c) => c !== "JP")
    .map((code) => ({ code, name: names.of(code) }))
    .sort((a, b) => a.name.localeCompare(b.name, lang));
  // Japan first, the rest alphabetical in the current language.
  return [{ code: "JP", name: names.of("JP") }, ...others];
}

// The 47 prefectures in their usual order. The Japanese name is what gets
// stored; the English name is only for display in English mode.
export const PREFECTURES = [
  ["北海道", "Hokkaido"], ["青森県", "Aomori"], ["岩手県", "Iwate"], ["宮城県", "Miyagi"],
  ["秋田県", "Akita"], ["山形県", "Yamagata"], ["福島県", "Fukushima"], ["茨城県", "Ibaraki"],
  ["栃木県", "Tochigi"], ["群馬県", "Gunma"], ["埼玉県", "Saitama"], ["千葉県", "Chiba"],
  ["東京都", "Tokyo"], ["神奈川県", "Kanagawa"], ["新潟県", "Niigata"], ["富山県", "Toyama"],
  ["石川県", "Ishikawa"], ["福井県", "Fukui"], ["山梨県", "Yamanashi"], ["長野県", "Nagano"],
  ["岐阜県", "Gifu"], ["静岡県", "Shizuoka"], ["愛知県", "Aichi"], ["三重県", "Mie"],
  ["滋賀県", "Shiga"], ["京都府", "Kyoto"], ["大阪府", "Osaka"], ["兵庫県", "Hyogo"],
  ["奈良県", "Nara"], ["和歌山県", "Wakayama"], ["鳥取県", "Tottori"], ["島根県", "Shimane"],
  ["岡山県", "Okayama"], ["広島県", "Hiroshima"], ["山口県", "Yamaguchi"], ["徳島県", "Tokushima"],
  ["香川県", "Kagawa"], ["愛媛県", "Ehime"], ["高知県", "Kochi"], ["福岡県", "Fukuoka"],
  ["佐賀県", "Saga"], ["長崎県", "Nagasaki"], ["熊本県", "Kumamoto"], ["大分県", "Oita"],
  ["宮崎県", "Miyazaki"], ["鹿児島県", "Kagoshima"], ["沖縄県", "Okinawa"],
];

// "1000001", "100-0001" or full-width "１００－０００１" -> "100-0001";
// anything else -> null.
export function normalizeJapanPostal(value) {
  const digits = value.normalize("NFKC").replace(/[^0-9]/g, "");
  return digits.length === 7 ? `${digits.slice(0, 3)}-${digits.slice(3)}` : null;
}

// Japanese postal-code lookup (zipcloud, free, no key). Returns
// { region, city, town } or null if not found or the service is down.
export async function lookupJapanPostal(postal) {
  const code = normalizeJapanPostal(postal);
  if (!code) return null;
  try {
    const res = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${code.replace("-", "")}`);
    const data = await res.json();
    const hit = data.results?.[0];
    return hit ? { region: hit.address1, city: hit.address2, town: hit.address3 } : null;
  } catch {
    return null;
  }
}
