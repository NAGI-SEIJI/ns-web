// Registration page: validates the form, switches the address layout with
// the country, fills in Japanese addresses from the postal code, and
// creates the account (members.js).

import { firebaseReady } from "../firebase.js";
import { register, toProfile, errorKey, MIN_PASSWORD } from "../members.js";
import { countryOptions, PREFECTURES, normalizeJapanPostal, lookupJapanPostal } from "../address.js";
import { t } from "../i18n.js";
import { currentLang } from "../lang.js";

const $ = (id) => document.getElementById(id);
const form = $("registerForm");
const country = $("country");
const regionSelect = $("regionSelect");
const regionText = $("regionText");

// Field order in each layout (see data-field in register.njk).
const ORDER_JP = ["postalCode", "region", "city", "line1", "line2"];
const ORDER_INTL = ["line1", "line2", "city", "region", "postalCode"];

const isJapan = () => country.value === "JP";
const value = (id) => $(id).value.trim();

// ---------- Country and prefecture lists (follow the language toggle) ----------

function fillCountries() {
  const selected = country.value || "JP";
  country.replaceChildren(...countryOptions(currentLang()).map(({ code, name }) => new Option(name, code)));
  country.value = selected;
}

function fillPrefectures() {
  const selected = regionSelect.value;
  const en = currentLang() === "en";
  regionSelect.replaceChildren(
    new Option(en ? "Select" : "選択してください", ""),
    ...PREFECTURES.map(([ja, eng]) => new Option(en ? eng : ja, ja)),
  );
  regionSelect.value = selected;
}

document.addEventListener("langchange", () => {
  fillCountries();
  fillPrefectures();
});

// ---------- Japanese / international layout ----------

function applyLayout() {
  form.classList.toggle("is-intl", !isJapan());
  // Only the visible region control is used and focusable.
  regionSelect.disabled = !isJapan();
  regionText.disabled = isJapan();
  // Reorder the address fields themselves, so tabbing follows what is shown.
  const fields = $("addressFields");
  for (const name of isJapan() ? ORDER_JP : ORDER_INTL) {
    fields.append(fields.querySelector(`[data-field="${name}"]`));
  }
}

country.addEventListener("change", applyLayout);

// ---------- Postal-code lookup (Japan) ----------

$("postalCode").addEventListener("input", async (e) => {
  if (!isJapan() || !normalizeJapanPostal(e.target.value)) return;
  const found = await lookupJapanPostal(e.target.value);
  if (!found || !isJapan()) return;
  regionSelect.value = found.region;
  $("city").value = found.city;
  // The town name starts the street address, unless something is typed there.
  if (!value("line1")) $("line1").value = found.town;
});

// ---------- Validation ----------

function setError(id, key) {
  const el = $(`err-${id}`);
  el.replaceChildren(key ? t(key) : "");
  const input = $(id === "region" ? (isJapan() ? "regionSelect" : "regionText") : id);
  input?.setAttribute("aria-invalid", String(Boolean(key)));
  return Boolean(key);
}

// Returns the ids of fields with problems, after showing their messages.
function validate() {
  const problems = [];
  const check = (id, key) => {
    if (setError(id, key)) problems.push(id);
  };

  const email = value("email");
  check("email", !email ? "member.error.required" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "member.error.emailFormat" : null);

  const password = $("password").value;
  check("password", !password ? "member.error.required" : password.length < MIN_PASSWORD ? "member.error.passwordShort" : null);
  check("passwordConfirm", $("passwordConfirm").value !== password ? "member.error.passwordMismatch" : null);

  check("familyName", value("familyName") ? null : "member.error.required");
  check("givenName", value("givenName") ? null : "member.error.required");

  if (isJapan()) {
    check("postalCode", normalizeJapanPostal(value("postalCode")) ? null : "member.error.postal");
    check("region", regionSelect.value ? null : "member.error.required");
  } else {
    setError("postalCode", null);
    setError("region", null);
  }
  check("city", value("city") ? null : "member.error.required");
  check("line1", value("line1") ? null : "member.error.required");

  const phone = value("phone").normalize("NFKC");
  check("phone", !phone ? "member.error.required" : !/^[0-9+() -]{6,24}$/.test(phone) ? "member.error.phone" : null);

  check("agree", $("agree").checked ? null : "member.error.agree");
  return problems;
}

// ---------- Submit ----------

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  $("formError").replaceChildren();

  const problems = validate();
  if (problems.length) {
    $("formError").replaceChildren(t("member.error.check"));
    const first = problems[0] === "region" ? (isJapan() ? "regionSelect" : "regionText") : problems[0];
    $(first).focus();
    return;
  }

  const button = $("registerSubmit");
  const label = [...button.childNodes];
  button.disabled = true;
  button.replaceChildren(t("member.sending"));

  try {
    const profile = toProfile({
      familyName: value("familyName"),
      givenName: value("givenName"),
      familyKana: value("familyKana"),
      givenKana: value("givenKana"),
      country: country.value,
      postalCode: value("postalCode"),
      region: isJapan() ? regionSelect.value : value("regionText"),
      city: value("city"),
      line1: value("line1"),
      line2: value("line2"),
      phone: value("phone"),
    });
    await register(value("email"), $("password").value, profile);
    $("doneEmail").textContent = value("email");
    form.hidden = true;
    $("registerDone").hidden = false;
    window.scrollTo(0, 0);
  } catch (err) {
    console.error(err);
    $("formError").replaceChildren(t(errorKey(err)));
    button.disabled = false;
    button.replaceChildren(...label);
  }
});

// ---------- Start ----------

fillCountries();
fillPrefectures();
applyLayout();

if (!firebaseReady) {
  $("notConfigured").hidden = false;
  $("registerSubmit").disabled = true;
}
