// Member accounts: registration, login, the account page.
// See firebase.js for how the pieces fit together.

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

// Where links in Firebase's emails (confirmation, password reset) return to.
const returnUrl = () => ({ url: new URL(`${BASE}login.html`, location.origin).href });

async function firebase() {
  const services = await getFirebase();
  // Firebase's emails go out in the site's current language.
  services.auth.languageCode = currentLang();
  return services;
}

// ---------- Registration ----------

// Creates the account, saves the member's details, and sends the
// confirmation email. Throws Firebase errors (see errorKey).
export async function register(email, password, profile) {
  const { auth, db, authApi, storeApi } = await firebase();
  const { user } = await authApi.createUserWithEmailAndPassword(auth, email, password);
  await storeApi.setDoc(storeApi.doc(db, "members", user.uid), {
    ...profile,
    createdAt: storeApi.serverTimestamp(),
    updatedAt: storeApi.serverTimestamp(),
  });
  await authApi.sendEmailVerification(user, returnUrl());
  return user;
}

export async function resendConfirmation() {
  const { auth, authApi } = await firebase();
  if (auth.currentUser) await authApi.sendEmailVerification(auth.currentUser, returnUrl());
}

// ---------- Login ----------

export async function logIn(email, password) {
  const { auth, authApi } = await firebase();
  return (await authApi.signInWithEmailAndPassword(auth, email, password)).user;
}

export async function logOut() {
  const { auth, authApi } = await firebase();
  await authApi.signOut(auth);
}

// Sends Firebase's password-reset email. For privacy, Firebase does not
// say whether the address has an account, so neither do we.
export async function sendPasswordReset(email) {
  const { auth, authApi } = await firebase();
  await authApi.sendPasswordResetEmail(auth, email, returnUrl());
}

// Calls fn(user or null) now and whenever the member logs in or out.
export async function onMemberChange(fn) {
  const { auth, authApi } = await firebase();
  return authApi.onAuthStateChanged(auth, fn);
}

// Re-checks the account with Firebase, e.g. after the member has clicked
// the confirmation link in another tab. Returns the refreshed user.
export async function refreshMember() {
  const { auth } = await firebase();
  if (!auth.currentUser) return null;
  await auth.currentUser.reload();
  // A fresh token carries the confirmed status to the database rules.
  await auth.currentUser.getIdToken(true);
  return auth.currentUser;
}

// The database rules read "email confirmed" from the member's login token,
// not from the account info the page sees. Firebase refreshes the account
// info when a page loads, but keeps using a token issued before the email
// was confirmed (tokens last up to an hour). This fetches a fresh token
// when the two disagree, so a just-confirmed member is let in straight away.
export async function syncConfirmed(user) {
  if (!user?.emailVerified) return;
  const { claims } = await user.getIdTokenResult();
  if (claims.email_verified !== true) await user.getIdToken(true);
}

// ---------- The member's details ----------

// The saved details, or null if there are none (e.g. registration was
// interrupted before they were saved).
export async function loadProfile(uid) {
  const { db, storeApi } = await firebase();
  const snap = await storeApi.getDoc(storeApi.doc(db, "members", uid));
  return snap.exists() ? snap.data() : null;
}

// Saves the details: updates them, or creates them if there were none.
export async function saveProfile(uid, profile, exists) {
  const { db, storeApi } = await firebase();
  const ref = storeApi.doc(db, "members", uid);
  if (exists) {
    await storeApi.updateDoc(ref, { ...profile, updatedAt: storeApi.serverTimestamp() });
  } else {
    await storeApi.setDoc(ref, { ...profile, createdAt: storeApi.serverTimestamp(), updatedAt: storeApi.serverTimestamp() });
  }
}

// ---------- Changing email or password ----------
// Both check the current password again first (Firebase requires a recent
// sign-in for these changes, and it protects a computer left logged in).

async function recheckPassword(currentPassword) {
  const { auth, authApi } = await firebase();
  const user = auth.currentUser;
  const credential = authApi.EmailAuthProvider.credential(user.email, currentPassword);
  try {
    await authApi.reauthenticateWithCredential(user, credential);
  } catch (err) {
    // Report a wrong current password as such, not as a failed login.
    if (["auth/invalid-credential", "auth/wrong-password"].includes(err?.code)) err.code = "app/wrong-current-password";
    throw err;
  }
  return { user, authApi };
}

// Sends a confirmation to the new address; the email only changes once
// that link is opened. Firebase then signs the member out everywhere, and
// they log in again with the new address.
export async function changeEmail(currentPassword, newEmail) {
  const { user, authApi } = await recheckPassword(currentPassword);
  await authApi.verifyBeforeUpdateEmail(user, newEmail, returnUrl());
}

export async function changePassword(currentPassword, newPassword) {
  const { user, authApi } = await recheckPassword(currentPassword);
  await authApi.updatePassword(user, newPassword);
}

// ---------- Errors ----------

// Firebase error -> key of a message in i18n.js.
export function errorKey(err) {
  switch (err?.code) {
    case "app/not-configured": return "member.error.notConfigured";
    case "app/wrong-current-password": return "member.error.wrongCurrentPassword";
    case "auth/email-already-in-use": return "member.error.emailInUse";
    case "auth/invalid-email": return "member.error.invalidEmail";
    case "auth/weak-password": return "member.error.weakPassword";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found": return "member.error.badLogin";
    case "auth/user-disabled": return "member.error.disabled";
    case "auth/too-many-requests": return "member.error.tooMany";
    case "auth/network-request-failed": return "member.error.network";
    default: return "member.error.general";
  }
}
