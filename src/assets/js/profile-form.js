// The member's name, address and phone fields (partials/profile-fields.njk),
// shared by the registration and account pages: country and prefecture
// lists in the current language, the Japanese / international layout,
// postal-code lookup, validation, and reading or filling the values.

import { countryOptions, PREFECTURES, normalizeJapanPostal, lookupJapanPostal } from "./address.js";
import { toProfile } from "./members.js";
import { t } from "./i18n.js";
import { currentLang } from "./lang.js";

const $ = (id) => document.getElementById(id);
const value = (id) => $(id).value.trim();

// Field order in each layout (see data-field in profile-fields.njk).
const ORDER_JP = ["postalCode", "region", "city", "line1", "line2"];
const ORDER_INTL = ["line1", "line2", "city", "region", "postalCode"];

// Shows (or clears, with key = null) the message under a field.
// Returns true if there is a problem.
export function showError(id, key) {
  const message = $(`err-${id}`);
  if (message) message.replaceChildren(key ? t(key) : "");
  const input = id === "region" ? (isJapan() ? $("regionSelect") : $("regionText")) : $(id);
  input?.setAttribute("aria-invalid", String(Boolean(key)));
  return Boolean(key);
}

// The control to focus for a field id (region has two).
export function controlFor(id) {
  return id === "region" ? (isJapan() ? $("regionSelect") : $("regionText")) : $(id);
}

function isJapan() {
  return $("country").value === "JP";
}

function fillCountries() {
  const country = $("country");
  const selected = country.value || "JP";
  country.replaceChildren(...countryOptions(currentLang()).map(({ code, name }) => new Option(name, code)));
  country.value = selected;
}

function fillPrefectures() {
  const select = $("regionSelect");
  const selected = select.value;
  const en = currentLang() === "en";
  select.replaceChildren(
    new Option(en ? "Select" : "選択してください", ""),
    ...PREFECTURES.map(([ja, eng]) => new Option(en ? eng : ja, ja)),
  );
  select.value = selected;
}

function applyLayout(form) {
  const japan = isJapan();
  form.classList.toggle("is-intl", !japan);
  // Only the visible region control is used and focusable.
  $("regionSelect").disabled = !japan;
  $("regionText").disabled = japan;
  // Reorder the address fields themselves, so tabbing follows what is shown.
  const fields = $("addressFields");
  for (const name of japan ? ORDER_JP : ORDER_INTL) {
    fields.append(fields.querySelector(`[data-field="${name}"]`));
  }
}

// Sets up the fields inside `form`. Returns { validate, values, fill }.
export function initProfileForm(form) {
  fillCountries();
  fillPrefectures();
  applyLayout(form);

  document.addEventListener("langchange", () => {
    fillCountries();
    fillPrefectures();
  });
  $("country").addEventListener("change", () => applyLayout(form));

  // Japanese postal code -> prefecture, city, and the start of the street.
  $("postalCode").addEventListener("input", async (e) => {
    if (!isJapan() || !normalizeJapanPostal(e.target.value)) return;
    const found = await lookupJapanPostal(e.target.value);
    if (!found || !isJapan()) return;
    $("regionSelect").value = found.region;
    $("city").value = found.city;
    if (!value("line1")) $("line1").value = found.town;
  });

  // Ids of fields with problems, after showing their messages.
  function validate() {
    const problems = [];
    const check = (id, key) => {
      if (showError(id, key)) problems.push(id);
    };
    check("familyName", value("familyName") ? null : "member.error.required");
    check("givenName", value("givenName") ? null : "member.error.required");
    if (isJapan()) {
      check("postalCode", normalizeJapanPostal(value("postalCode")) ? null : "member.error.postal");
      check("region", $("regionSelect").value ? null : "member.error.required");
    } else {
      showError("postalCode", null);
      showError("region", null);
    }
    check("city", value("city") ? null : "member.error.required");
    check("line1", value("line1") ? null : "member.error.required");
    const phone = value("phone").normalize("NFKC");
    check("phone", !phone ? "member.error.required" : !/^[0-9+() -]{6,24}$/.test(phone) ? "member.error.phone" : null);
    return problems;
  }

  // The values in the stored shape (see members.js).
  function values() {
    return toProfile({
      familyName: value("familyName"),
      givenName: value("givenName"),
      familyKana: value("familyKana"),
      givenKana: value("givenKana"),
      country: $("country").value,
      postalCode: value("postalCode"),
      region: isJapan() ? $("regionSelect").value : value("regionText"),
      city: value("city"),
      line1: value("line1"),
      line2: value("line2"),
      phone: value("phone"),
    });
  }

  // Puts saved details back into the fields.
  function fill(profile) {
    $("country").value = profile.country || "JP";
    applyLayout(form);
    for (const id of ["familyName", "givenName", "familyKana", "givenKana", "postalCode", "city", "line1", "line2", "phone"]) {
      $(id).value = profile[id] ?? "";
    }
    if (isJapan()) $("regionSelect").value = profile.region ?? "";
    else $("regionText").value = profile.region ?? "";
  }

  return { validate, values, fill };
}
