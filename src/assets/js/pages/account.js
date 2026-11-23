// Account page (header account icon).
//   Logged out           -> the login page, coming back here afterwards
//   Email not confirmed  -> ask them to confirm; resend; "I've confirmed"
//   Confirmed            -> their details in the shared profile fields,
//                           editable and saved to the database; log out

import { firebaseReady } from "../firebase.js";
import {
  onMemberChange, refreshMember, resendConfirmation, logOut,
  syncConfirmed, loadProfile, saveProfile, errorKey,
} from "../members.js";
import { initProfileForm, controlFor } from "../profile-form.js";
import { BASE } from "../config.js";
import { t } from "../i18n.js";

const $ = (id) => document.getElementById(id);
const form = $("accountForm");
const profileForm = initProfileForm(form);

let member = null; // the signed-in user
let hasProfile = false; // whether their details are saved yet

// "loading", "unconfirmed", "confirmed", or "failed" (details could not be
// loaded: an error message, no form, so nothing blank can be saved).
function show(state) {
  $("accountLoading").hidden = state !== "loading";
  $("accountUnconfirmed").hidden = state !== "unconfirmed";
  form.hidden = state !== "confirmed";
  $("accountFailed").hidden = state !== "failed";
  $("logOut").hidden = state === "loading";
}

function say(prefix, { error = null, message = null } = {}) {
  $(`${prefix}Error`).replaceChildren(error ? t(error) : "");
  $(`${prefix}Message`).replaceChildren(message ? t(message) : "");
}

async function showConfirmed() {
  show("loading");
  try {
    await syncConfirmed(member);
    const profile = await loadProfile(member.uid);
    hasProfile = Boolean(profile);
    $("missingProfile").hidden = hasProfile;
    if (profile) profileForm.fill(profile);
    show("confirmed");
  } catch (err) {
    console.error(err);
    $("accountFailedText").replaceChildren(t(errorKey(err)));
    show("failed");
  }
}

function showMember(user) {
  member = user;
  if (!user) {
    location.replace(`${BASE}login.html?next=account.html`);
    return;
  }
  document.querySelectorAll(".member-email").forEach((el) => (el.textContent = user.email));
  if (user.emailVerified) showConfirmed();
  else show("unconfirmed");
}

// ---------- Email not confirmed ----------

$("checkConfirmed").addEventListener("click", async () => {
  say("unconfirmed");
  try {
    const user = await refreshMember();
    if (user?.emailVerified) showMember(user);
    else say("unconfirmed", { error: "member.stillUnconfirmed" });
  } catch (err) {
    console.error(err);
    say("unconfirmed", { error: errorKey(err) });
  }
});

$("resendConfirmation").addEventListener("click", async () => {
  say("unconfirmed");
  try {
    await resendConfirmation();
    say("unconfirmed", { message: "member.resent" });
  } catch (err) {
    console.error(err);
    say("unconfirmed", { error: errorKey(err) });
  }
});

// ---------- Saving details ----------

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  say("form");
  const problems = profileForm.validate();
  if (problems.length) {
    say("form", { error: "member.error.check" });
    controlFor(problems[0]).focus();
    return;
  }
  const button = $("accountSave");
  button.disabled = true;
  try {
    await saveProfile(member.uid, profileForm.values(), hasProfile);
    hasProfile = true;
    $("missingProfile").hidden = true;
    say("form", { message: "member.saved" });
  } catch (err) {
    console.error(err);
    say("form", { error: errorKey(err) });
  } finally {
    button.disabled = false;
  }
});

// ---------- Log out ----------

$("logOut").addEventListener("click", async () => {
  await logOut();
  location.assign(`${BASE}login.html`);
});

// ---------- Start ----------

if (!firebaseReady) {
  $("notConfigured").hidden = false;
  $("accountLoading").hidden = true;
} else {
  show("loading");
  onMemberChange(showMember);
}
