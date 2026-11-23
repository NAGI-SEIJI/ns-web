// Login page: email and password, plus "forgot password", which sends
// Firebase's reset email to the address typed in.

import { firebaseReady } from "../firebase.js";
import { logIn, sendPasswordReset, onMemberChange, errorKey } from "../members.js";
import { showError } from "../profile-form.js";
import { queryParam } from "../data.js";
import { BASE } from "../config.js";
import { t } from "../i18n.js";

const $ = (id) => document.getElementById(id);

// Where to go after logging in: ?next=<page> on this site, else the
// account page. Only plain page names are accepted, never other sites.
function nextPage() {
  const next = queryParam("next");
  return `${BASE}${next && /^[a-z0-9-]+\.html$/.test(next) ? next : "account.html"}`;
}

function setMessages({ error = null, message = null } = {}) {
  $("formError").replaceChildren(error ? t(error) : "");
  $("formMessage").replaceChildren(message ? t(message) : "");
}

$("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  setMessages();
  const email = $("email").value.trim();
  const password = $("password").value;
  const bad = [
    showError("email", email ? null : "member.error.required"),
    showError("password", password ? null : "member.error.required"),
  ];
  if (bad.some(Boolean)) return;

  const button = $("loginSubmit");
  button.disabled = true;
  try {
    await logIn(email, password);
    location.assign(nextPage());
  } catch (err) {
    console.error(err);
    setMessages({ error: errorKey(err) });
    button.disabled = false;
  }
});

$("forgotPassword").addEventListener("click", async () => {
  setMessages();
  const email = $("email").value.trim();
  if (!email) {
    showError("email", "member.error.emailForReset");
    $("email").focus();
    return;
  }
  showError("email", null);
  try {
    await sendPasswordReset(email);
    // Same message whether or not the address has an account.
    setMessages({ message: "member.resetSent" });
  } catch (err) {
    console.error(err);
    if (err?.code === "auth/user-not-found") setMessages({ message: "member.resetSent" });
    else setMessages({ error: errorKey(err) });
  }
});

if (!firebaseReady) {
  $("notConfigured").hidden = false;
  $("loginSubmit").disabled = true;
  $("forgotPassword").disabled = true;
} else {
  // Already logged in: go straight on.
  onMemberChange((user) => {
    if (user) location.replace(nextPage());
  });
}
