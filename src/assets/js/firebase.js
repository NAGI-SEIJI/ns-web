// Firebase connection, loaded only on pages that need it (member pages).
//
// Uses two Firebase services:
//   Authentication  the member accounts: ID, email, password (stored only
//                   as a hash by Google), email confirmation, login limits
//   Firestore       the members collection: name, address and phone, one
//                   document per member, named after their account ID
// Who may read or write what is set by firestore.rules.

import { firebaseConfig } from "./firebase-config.js";

const SDK = "https://www.gstatic.com/firebasejs/13.2.0";

export const firebaseReady = Boolean(firebaseConfig);

let services;

// { auth, db, authApi, storeApi }: the signed-in state and database, plus
// the Firebase functions for each. Loaded once, on first use.
export function getFirebase() {
  if (!firebaseReady) return Promise.reject(Object.assign(new Error("Firebase is not set up"), { code: "app/not-configured" }));
  services ??= (async () => {
    const [{ initializeApp }, authApi, storeApi] = await Promise.all([
      import(`${SDK}/firebase-app.js`),
      import(`${SDK}/firebase-auth.js`),
      import(`${SDK}/firebase-firestore.js`),
    ]);
    const app = initializeApp(firebaseConfig);
    return { auth: authApi.getAuth(app), db: storeApi.getFirestore(app), authApi, storeApi };
  })();
  return services;
}
