// Member accounts: registration now; login and the account page build on
// the same functions. See firebase.js for how the pieces fit together.

import { getFirebase } from "./firebase.js";
import { normalizeJapanPostal } from "./address.js";
import { currentLang } from "./lang.js";
import { BASE } from "./config.js";

export const MIN_PASSWORD = 8;

// Every member document has exactly these fields (firestore.rules checks
// the same list). Optional ones are stored as "" when left blank.
export const PROFILE_FIELDS = [
  "familyName", "givenName", "familyKana", "givenKana",
  "country", "postalCode", "region", "city", "line1", "line2", "phone",
];

// Form values -> the stored shape. Names and address text are kept as
// typed; postal codes and phone numbers are normalised.
export function toProfile(values) {
  const japan = values.country === "JP";
  const text = (v) => (v ?? "").trim();
  return {
    familyName: text(values.familyName),
    givenName: text(values.givenName),
    familyKana: japan ? text(values.familyKana) : "",
    givenKana: japan ? text(values.givenKana) : "",
    country: values.country,
    postalCode: japan ? normalizeJapanPostal(values.postalCode) ?? text(values.postalCode) : text(values.postalCode),
    region: text(values.region),
    city: text(values.city),
    line1: text(values.line1),
    line2: text(values.line2),
    phone: text(values.phone).normalize("NFKC"),
  };
}

// Creates the account, saves the member's details, and sends the
// confirmation email. Throws Firebase errors (see errorKey).
export async function register(email, password, profile) {
  const { auth, db, authApi, storeApi } = await getFirebase();
  auth.languageCode = currentLang();

  const { user } = await authApi.createUserWithEmailAndPassword(auth, email, password);

  await storeApi.setDoc(storeApi.doc(db, "members", user.uid), {
    ...profile,
    createdAt: storeApi.serverTimestamp(),
    updatedAt: storeApi.serverTimestamp(),
  });

  // The link in the email comes back to the login page.
  await authApi.sendEmailVerification(user, { url: new URL(`${BASE}login.html`, location.origin).href });
  return user;
}

// Firebase error -> key of a message in i18n.js.
export function errorKey(err) {
  switch (err?.code) {
    case "app/not-configured": return "member.error.notConfigured";
    case "auth/email-already-in-use": return "member.error.emailInUse";
    case "auth/invalid-email": return "member.error.invalidEmail";
    case "auth/weak-password": return "member.error.weakPassword";
    case "auth/too-many-requests": return "member.error.tooMany";
    case "auth/network-request-failed": return "member.error.network";
    default: return "member.error.general";
  }
}
