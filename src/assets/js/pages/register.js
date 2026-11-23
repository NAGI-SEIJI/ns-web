// Registration page: account fields (email, password) plus the shared
// profile fields (profile-form.js); creates the account (members.js).

import { firebaseReady } from "../firebase.js";
import { register, errorKey, MIN_PASSWORD } from "../members.js";
import { initProfileForm, showError, controlFor } from "../profile-form.js";
import { t } from "../i18n.js";

const $ = (id) => document.getElementById(id);
const form = $("registerForm");
const profileForm = initProfileForm(form);

// Ids of fields with problems, after showing their messages.
function validate() {
  const problems = [];
  const check = (id, key) => {
    if (showError(id, key)) problems.push(id);
  };

  const email = $("email").value.trim();
  check("email", !email ? "member.error.required" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "member.error.emailFormat" : null);
  const password = $("password").value;
  check("password", !password ? "member.error.required" : password.length < MIN_PASSWORD ? "member.error.passwordShort" : null);
  check("passwordConfirm", $("passwordConfirm").value !== password ? "member.error.passwordMismatch" : null);

  problems.push(...profileForm.validate());

  check("agree", $("agree").checked ? null : "member.error.agree");
  return problems;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  $("formError").replaceChildren();

  const problems = validate();
  if (problems.length) {
    $("formError").replaceChildren(t("member.error.check"));
    controlFor(problems[0]).focus();
    return;
  }

  const button = $("registerSubmit");
  const label = [...button.childNodes];
  button.disabled = true;
  button.replaceChildren(t("member.sending"));

  try {
    const email = $("email").value.trim();
    await register(email, $("password").value, profileForm.values());
    $("doneEmail").textContent = email;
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

if (!firebaseReady) {
  $("notConfigured").hidden = false;
  $("registerSubmit").disabled = true;
}
